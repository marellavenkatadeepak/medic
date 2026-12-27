const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const read = file => readFileSync(resolve(__dirname, '..', file), 'utf8');
const env = { ANON_KEY: 'test-only-anon', INSFORGE_BASE_URL: 'https://test.invalid' };
const key = 'synthetic-provider-secret';
const body = { organName: 'test', analysisText: 'test', file_base64: 'YQ==',
    patient_wallet: 'fixture', message: 'test' };

function config(settings) {
    const context = { process: { env: settings }, URL, module: {} };
    vm.runInNewContext(read('verification-config.cjs'), context);
    return context.module.exports;
}

test('verification needs an anonymous key and trusted HTTPS origin', () => {
    for (const settings of [{}, { ...env, ANON_KEY: ' ' }, { ...env, INSFORGE_BASE_URL: '' }]) {
        assert.throws(() => config(settings), /Set INSFORGE/);
    }
    for (const url of ['http://test.invalid', 'https://user@test.invalid', 'https://test.invalid/path']) {
        assert.throws(() => config({ ...env, INSFORGE_BASE_URL: url }), /HTTPS origin/);
    }
    assert.equal(config(env).anonKey, env.ANON_KEY);
});

const handlers = ['analyze-organ.js', 'analyze-report.js', 'medical-chatbot.js',
    '../frontend/analyze-report.js'];
test('function and verification sources contain no Google key or JWT literals', () => {
    for (const file of [...handlers, 'verification-config.cjs', 'verify-analyze.js',
        'verify-chatbot.js', 'verify-storage.js']) {
        assert.ok(!/AIza[\w-]{35}|eyJ[\w-]+\.[\w-]+\.[\w-]+/.test(read(file)), file);
    }
});

// Substitute Deno's npm imports with offline doubles. No network or local env access.
function load(file, settings, fail = false) {
    const messages = [];
    const log = (...args) => messages.push(args.join(' '));
    const calls = [];
    async function generate() {
        if (fail) throw new Error(key + env.ANON_KEY);
        return { response: { text: () => '{"answer":"ok","summary":"ok"}' } };
    }
    class GoogleGenerativeAI {
        constructor(value) { calls.push(value); }
        getGenerativeModel() {
            return { generateContent: generate, startChat: () => ({ sendMessage: generate }) };
        }
    }
    const query = {
        select() { return this; }, eq() { return this; }, order() { return this; },
        limit() { return { data: [] }; },
        insert() { return { select: () => ({ data: [{ id: 1 }] }), then: cb => Promise.resolve().then(cb) }; }
    };
    const source = read(file).replace(/^import .*;$/gm, '').replace('export default async function', 'async function handle');
    const handle = vm.runInNewContext(source + '\nhandle', {
        GoogleGenerativeAI, Deno: { env: { get: name => settings[name] } },
        createClient: () => ({ database: { from: () => query } }),
        Response, TextEncoder, crypto: globalThis.crypto, console: { log, error: log }
    });
    return { handle, calls, messages };
}
const request = { method: 'POST', json: async () => body };
for (const file of handlers) {
    test(file + ' handles preflight and rejects missing or blank configuration before AI use', async () => {
        for (const value of [undefined, '   ']) {
            const { handle, calls } = load(file, { ...env, GOOGLE_API_KEY: value });
            assert.equal((await handle({ method: 'OPTIONS' })).status, 204);
            const response = await handle(request);
            assert.ok((await response.json()).error);
            assert.equal(calls.length, 0);
        }
    });
    test(file + ' uses configured key and keeps provider errors private', async () => {
        for (const fail of [false, true]) {
            const { handle, calls, messages } = load(file, { ...env, GOOGLE_API_KEY: key }, fail);
            const response = await handle(request);
            const result = await response.json();
            assert.equal(calls.length, 1);
            assert.ok(calls[0] === key);
            assert.equal(Boolean(result.error), fail);
            if (!fail) assert.equal(response.status, 200);
            const output = JSON.stringify([messages, result]);
            for (const marker of [key.slice(0, 5), env.ANON_KEY]) assert.ok(!output.includes(marker));
        }
    });
}

