const http = require('http');

async function makeRequest(path, method = 'GET', data = null, cookies = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3001,
      path: '/api' + path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    if (cookies) {
      options.headers['Cookie'] = cookies;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: body ? JSON.parse(body) : null
        });
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING BACKEND E2E TESTS ---');
  let failures = 0;
  let cookies = '';

  try {
    // 1. Test Health
    const health = await makeRequest('/health');
    if (health.status !== 200) { failures++; console.error('❌ Health check failed'); }
    else console.log('✅ Health check passed');

    // 2. Test Login
    const login = await makeRequest('/auth/login', 'POST', { email: 'admin@acme.com', password: 'password123' });
    if (login.status !== 200) { failures++; console.error('❌ Login failed:', login.body); }
    else {
      console.log('✅ Login successful');
      const setCookie = login.headers['set-cookie'];
      if (setCookie) cookies = setCookie[0].split(';')[0];
    }

    // 3. Test Dashboards (requires login)
    const dash = await makeRequest('/dashboard/summary', 'GET', null, cookies);
    if (dash.status !== 200) { failures++; console.error('❌ Dashboard summary failed:', dash.status); }
    else console.log('✅ Dashboard Summary endpoint passed');

    // 4. Test Logs
    const logs = await makeRequest('/logs?limit=5', 'GET', null, cookies);
    if (logs.status !== 200) { failures++; console.error('❌ Fetch Logs failed:', logs.status); }
    else console.log(`✅ Fetch Logs passed (${logs.body.data ? logs.body.data.length : 0} items)`);

    // 5. Test Alerts
    const alerts = await makeRequest('/alerts', 'GET', null, cookies);
    if (alerts.status !== 200) { failures++; console.error('❌ Fetch Alerts failed:', alerts.status); }
    else console.log('✅ Fetch Alerts passed');

  } catch (err) {
    console.error('Test script error:', err);
    failures++;
  }

  console.log('\n--- TEST RESULTS ---');
  if (failures === 0) console.log('🎉 ALL BACKEND SERVICES PASSED!');
  else console.log(`💥 ${failures} TESTS FAILED.`);
}

runTests();
