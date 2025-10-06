// Quick test - Run this while server is running in another terminal
import fetch from 'node-fetch';

const testContactForm = async () => {
  console.log('🧪 Testing Contact Form...\n');
  
  const testData = {
    name: 'Nguyễn Văn Test',
    email: 'test@example.com',
    phone: '0123456789',
    service: 'Thu mua phế liệu',
    message: 'Đây là tin nhắn test từ API - ' + new Date().toLocaleString('vi-VN')
  };

  console.log('📤 Sending:', testData);
  console.log('');

  try {
    const response = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ SUCCESS!');
      console.log('📧 Email sent!');
      console.log('💾 Data saved to database!');
      console.log('\nResponse:', result);
      console.log('\n👉 Check email: baolongscrap@gmail.com');
      console.log('👉 Check Supabase: https://supabase.com/dashboard/project/qyoojspfuwbjsebmqciv/editor/public/contacts');
    } else {
      console.log('❌ FAILED');
      console.log('Status:', response.status);
      console.log('Error:', result);
    }
  } catch (error) {
    console.log('❌ ERROR:', error.message);
    console.log('\n⚠️  Make sure server is running in another terminal:');
    console.log('   npm start');
  }
};

testContactForm();
