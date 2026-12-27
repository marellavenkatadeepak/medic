const { baseUrl, anonKey } = require('./verification-config.cjs');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(baseUrl, anonKey, {
    auth: {
        persistSession: false
    }
});

async function testStorage() {
    console.log("Testing Storage Access with ANON_KEY...");

    // 1. Try to list files
    const { data: listData, error: listError } = await supabase
        .storage
        .from('medical-reports')
        .list();

    if (listError) {
        console.error("Storage listing failed");
        process.exitCode = 1;
    } else {
        console.log("List Success. Found files:", listData.length);
        if (listData.length > 0) {

            // 2. Try to download first file
            const { data: dlData, error: dlError } = await supabase
                .storage
                .from('medical-reports')
                .download(listData[0].name);

            if (dlError) {
                console.error("Storage download failed");
                process.exitCode = 1;
            } else {
                console.log("Download Success. File size:", dlData.size);
            }
        }
    }
}

testStorage().catch(() => {
    console.error('Storage verification failed');
    process.exitCode = 1;
});
