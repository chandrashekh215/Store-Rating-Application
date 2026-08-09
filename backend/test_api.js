const http = require('http');
const app = require('./src/app');
const prisma = require('./src/config/db');

async function runTests() {
  console.log('🚀 Starting API Verification Tests...');

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;
  const baseUrl = `http://localhost:${port}/api`;

  let adminToken = '';
  let normalUserToken = '';
  let storeOwnerToken = '';

  const request = async (method, path, body = null, token = null) => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const opts = { method, headers };
    const res = await fetch(`${baseUrl}${path}`, {
      ...opts,
      body: body ? JSON.stringify(body) : null
    });
    const json = await res.json();
    return { status: res.status, data: json };
  };

  try {
    // 1. Test Admin Login
    console.log('\n--- Test 1: Admin Login ---');
    const adminLogin = await request('POST', '/auth/login', {
      email: 'admin@storerating.com',
      password: 'Admin@12345'
    });
    console.log(`Status: ${adminLogin.status}`);
    if (adminLogin.status === 200 && adminLogin.data.data.token) {
      adminToken = adminLogin.data.data.token;
      console.log('✅ Admin login successful.');
    } else {
      throw new Error(`Admin login failed: ${JSON.stringify(adminLogin.data)}`);
    }

    // 2. Test Admin Dashboard
    console.log('\n--- Test 2: Admin Dashboard Metrics ---');
    const adminDash = await request('GET', '/admin/dashboard', null, adminToken);
    console.log(`Status: ${adminDash.status}, Data:`, adminDash.data.data);
    if (adminDash.status === 200 && adminDash.data.data.totalUsers >= 1) {
      console.log('✅ Admin dashboard stats retrieved successfully.');
    } else {
      throw new Error('Admin dashboard failed');
    }

    // 3. Test Invalid Signup Validation (Name < 20 characters)
    console.log('\n--- Test 3: Validation (Name < 20 chars should fail) ---');
    const invalidSignup = await request('POST', '/auth/register', {
      name: 'Short Name', // < 20 chars
      email: 'shortname@example.com',
      password: 'Password@123',
      address: '123 Test Street'
    });
    console.log(`Status: ${invalidSignup.status} (Expected 400)`);
    if (invalidSignup.status === 400) {
      console.log('✅ Validation correctly rejected short name < 20 characters.');
    } else {
      throw new Error('Validation rule for min 20 chars failed!');
    }

    // 4. Test Valid Normal User Registration (Name >= 20 chars, Password 8-16 chars)
    console.log('\n--- Test 4: Valid Registration (Name >= 20 chars, Pwd 8-16 chars) ---');
    const validSignup = await request('POST', '/auth/register', {
      name: 'Christopher Alexander Vance', // 28 chars
      email: 'chris.vance@example.com',
      password: 'SecretPass@123', // 14 chars (>=8, <=16, 1 uppercase, 1 special)
      address: '777 Validation Boulevard, Suite 100, Testville'
    });
    console.log(`Status: ${validSignup.status}`);
    if (validSignup.status === 201) {
      console.log('✅ Normal user registration successful.');
    } else {
      throw new Error(`Valid registration failed: ${JSON.stringify(validSignup.data)}`);
    }

    // 5. Test Normal User Login
    console.log('\n--- Test 5: Normal User Login ---');
    const userLogin = await request('POST', '/auth/login', {
      email: 'user1@storerating.com',
      password: 'User@123456'
    });
    console.log(`Status: ${userLogin.status}`);
    if (userLogin.status === 200) {
      normalUserToken = userLogin.data.data.token;
      console.log('✅ Normal user login successful.');
    } else {
      throw new Error('Normal user login failed');
    }

    // 6. Test Store Directory Query for Normal User
    console.log('\n--- Test 6: Get Stores Directory for Normal User ---');
    const storesRes = await request('GET', '/stores', null, normalUserToken);
    console.log(`Status: ${storesRes.status}, Store Count: ${storesRes.data.data.stores.length}`);
    if (storesRes.status === 200 && storesRes.data.data.stores.length > 0) {
      console.log('✅ Stores directory retrieved with rating data.');
    } else {
      throw new Error('Store directory failed');
    }

    // 7. Test Rating Submission (Normal User)
    console.log('\n--- Test 7: Submit Rating (1-5 stars) ---');
    const targetStoreId = storesRes.data.data.stores[0].id;
    const submitRating = await request('POST', '/ratings', {
      store_id: targetStoreId,
      rating_value: 5
    }, normalUserToken);
    console.log(`Status: ${submitRating.status}`);
    if (submitRating.status === 201 || submitRating.status === 200) {
      console.log('✅ Rating submitted successfully.');
    } else {
      throw new Error('Rating submission failed');
    }

    // 8. Test Store Owner Login & Dashboard
    console.log('\n--- Test 8: Store Owner Login & Dashboard ---');
    const ownerLogin = await request('POST', '/auth/login', {
      email: 'owner1@storerating.com',
      password: 'Owner@12345'
    });
    if (ownerLogin.status === 200) {
      storeOwnerToken = ownerLogin.data.data.token;
      const ownerDash = await request('GET', '/store-owner/dashboard', null, storeOwnerToken);
      console.log(`Owner Dashboard Status: ${ownerDash.status}, Average Rating: ${ownerDash.data.data.averageRating}`);
      if (ownerDash.status === 200) {
        console.log('✅ Store owner dashboard verified.');
      } else {
        throw new Error('Store owner dashboard failed');
      }
    }

    // 9. Test Password Update
    console.log('\n--- Test 9: Update Password ---');
    const updatePwd = await request('PUT', '/auth/update-password', {
      oldPassword: 'SecretPass@123',
      newPassword: 'UpdatedPass@99'
    }, validSignup.data.data.token);
    console.log(`Status: ${updatePwd.status}`);
    if (updatePwd.status === 200) {
      console.log('✅ Password update verified.');
    } else {
      throw new Error('Password update failed');
    }

    console.log('\n🎉 ALL BACKEND API INTEGRATION TESTS PASSED PERFECTLY!\n');
  } catch (err) {
    console.error('\n❌ Test Error:', err.message);
    process.exitCode = 1;
  } finally {
    server.close();
    await prisma.$disconnect();
  }
}

runTests();
