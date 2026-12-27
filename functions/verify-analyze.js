const { baseUrl, anonKey } = require('./verification-config.cjs');

async function verify() {
    try {
        const response = await fetch(baseUrl + '/functions/analyze-report', {
            method: 'POST',
            redirect: 'error',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + anonKey
            },
            body: JSON.stringify({
                patient_wallet: '0x0000000000000000000000000000000000000000',
                // Omit file_base64 to exercise request validation.
            })
        });
        console.log('analyze-report HTTP status:', response.status);
        if (response.status !== 400) process.exitCode = 1;
    } catch {
        console.error('Verification request failed');
        process.exitCode = 1;
    }
}

verify();
