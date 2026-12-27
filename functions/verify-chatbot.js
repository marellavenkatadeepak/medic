const { baseUrl, anonKey } = require('./verification-config.cjs');

async function verify() {
    try {
        const response = await fetch(baseUrl + '/functions/medical-chatbot', {
            method: 'POST',
            redirect: 'error',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + anonKey
            },
            body: JSON.stringify({
                patient_wallet: '0x0000000000000000000000000000000000000000',
                message: 'Hello'
            })
        });
        console.log('medical-chatbot HTTP status:', response.status);
        if (response.status !== 200) process.exitCode = 1;
    } catch {
        console.error('Verification request failed');
        process.exitCode = 1;
    }
}

verify();
