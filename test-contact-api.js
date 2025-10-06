// Test Contact API Script
// Run: node test-contact-api.js

const API_URL = 'http://localhost:3000/api/contact';

const testData = {
  name: 'Nguyễn Văn Test',
  email: 'test@example.com',
  phone: '0123456789',
  service: 'Thu mua phế liệu',
  message: 'Đây là tin nhắn test từ API'
};

async function testContactAPI() {
  console.log('🧪 Testing Contact API...\n');
  console.log('📤 Sending data:', testData);
  console.log('');

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    const result = await response.json();

    console.log('📥 Response Status:', response.status);
    console.log('📥 Response Data:', JSON.stringify(result, null, 2));
    console.log('');

    if (response.ok) {
      console.log('✅ SUCCESS! Contact form API is working!');
      console.log('');
      console.log('Next steps:');
      console.log('1. Check email: baolongscrap@gmail.com');
      console.log('2. Check Supabase Table Editor -> contacts table');
      console.log('3. You should see the new contact entry!');
    } else {
      console.log('❌ FAILED! Error:', result.error);
    }
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.log('');
    console.log('Make sure server is running: npm run dev');
  }
}

testContactAPI();
