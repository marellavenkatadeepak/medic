// Verification scripts run locally against a trusted test project.
const baseUrl = process.env.INSFORGE_BASE_URL?.trim().replace(/\/+$/, '');
const anonKey = process.env.ANON_KEY?.trim();
if (!baseUrl || !anonKey) {
    throw new Error('Set INSFORGE_BASE_URL and ANON_KEY before verification');
}
let valid = false;
try {
    const url = new URL(baseUrl);
    valid = url.protocol === 'https:' && url.origin === baseUrl;
} catch {
    // URL parsing errors can contain the original input.
}
if (!valid) throw new Error('Use an HTTPS origin for INSFORGE_BASE_URL');
module.exports = { baseUrl, anonKey };

