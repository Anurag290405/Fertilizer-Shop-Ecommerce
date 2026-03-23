// Native fetch is available in Node 18+

const BASE_URL = 'http://localhost:5000/api/users';
const TEST_USER = {
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    password: 'password123'
};

async function testAuth() {
    try {
        console.log('--- Testing Registration ---');
        const registerRes = await fetch(`${BASE_URL}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(TEST_USER)
        });
        const registerData = await registerRes.json();
        console.log('Register Status:', registerRes.status);
        if (!registerRes.ok) console.error('Register Error:', registerData);
        else console.log('Registered User:', registerData.email);

        console.log('\n--- Testing Login ---');
        const loginRes = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: TEST_USER.email, password: TEST_USER.password })
        });

        // Extract cookie
        const cookies = loginRes.headers.get('set-cookie');
        const loginData = await loginRes.json();
        console.log('Login Status:', loginRes.status);
        if (!loginRes.ok) console.error('Login Error:', loginData);
        else console.log('Logged In User:', loginData.email);

        console.log('\n--- Testing Protected Route (Profile) ---');
        const profileRes = await fetch(`${BASE_URL}/profile`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookies // Pass the cookie manually
            }
        });
        const profileData = await profileRes.json();
        console.log('Profile Status:', profileRes.status);
        if (!profileRes.ok) console.error('Profile Error:', profileData);
        else console.log('Profile User:', profileData.email);

    } catch (error) {
        console.error('Test Failed:', error);
    }
}

testAuth();
