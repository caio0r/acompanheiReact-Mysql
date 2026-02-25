
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

const runVerification = async () => {
    try {
        console.log('--- Starting Verification (Authenticated) ---');

        // 0. Login
        console.log('0. Logging in as admin...');
        let token;
        try {
            const loginRes = await axios.post(`${API_URL}/auth/login`, {
                email: 'admin',
                password: 'admin'
            });
            token = loginRes.data.token;
            console.log('   Login successful. Token received.');
        } catch (error) {
            console.error('   Login failed. Ensure seed_user.js was run.');
            throw error;
        }

        const authHeaders = {
            headers: { Authorization: `Bearer ${token}` }
        };

        // 1. Create a Provider
        console.log('1. Creating a test provider...');
        // Note: In a real run, unique constraints might fail if we run this multiple times.
        // We'll append a timestamp to make it unique for testing.
        const uniqueId = Date.now();
        const providerRes = await axios.post(`${API_URL}/providers`, {
            name: `Test Hospital ${uniqueId}`,
            cnpj: '00.000.000/0001-00',
            service_type: 'Cardiology',
            contact_email: 'test@hospital.com'
        }, authHeaders);
        const providerId = providerRes.data.id;
        console.log(`   Provider created with ID: ${providerId}`);

        // 2. Get Stages
        console.log('2. Fetching stages...');
        const stagesRes = await axios.get(`${API_URL}/stages`, authHeaders);
        if (stagesRes.data.length === 0) throw new Error('No stages found');
        const firstStageId = stagesRes.data[0].id;
        const secondStageId = stagesRes.data[1]?.id;
        console.log(`   Found ${stagesRes.data.length} stages. First ID: ${firstStageId}`);

        // 3. Create a Process
        console.log('3. Creating a process...');
        const processRes = await axios.post(`${API_URL}/processes`, {
            provider_id: providerId,
            current_stage_id: firstStageId,
            contract_manager: 'Tester Manager'
        }, authHeaders);
        const processId = processRes.data.id;
        console.log(`   Process created with ID: ${processId}`);

        // 4. List Processes
        console.log('4. Listing processes...');
        const listRes = await axios.get(`${API_URL}/processes`, authHeaders);
        const found = listRes.data.find(p => p.id === processId);
        if (!found) throw new Error('Created process not found in list');
        console.log('   Process found in list.');

        // 5. Update Stage
        if (secondStageId) {
            console.log(`5. Moving process to next stage (ID: ${secondStageId})...`);
            await axios.put(`${API_URL}/processes/${processId}/stage`, {
                new_stage_id: secondStageId
            }, authHeaders);
            console.log('   Stage updated.');

            // Verify update
            const updatedRes = await axios.get(`${API_URL}/processes`, authHeaders);
            const updatedProcess = updatedRes.data.find(p => p.id === processId);
            if (updatedProcess.current_stage_id !== secondStageId) throw new Error('Stage update not reflected');
            console.log('   Update verified.');
        } else {
            console.log('SKIPPING STEP 5: Only one stage available.');
        }

        console.log('\n--- VERIFICATION SUCCESSFUL ---');

    } catch (error) {
        console.error('\n--- VERIFICATION FAILED ---');
        console.error(error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        }
    }
};

runVerification();
