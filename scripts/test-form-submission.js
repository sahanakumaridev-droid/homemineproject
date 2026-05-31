// Test script to verify form submission and email notifications
require('dotenv').config({ path: '.env.local' });

async function testFormSubmission() {
  console.log('🧪 Testing Form Submission & Email Notifications\n');
  
  console.log('📧 Email Configuration:');
  console.log('- Recipient (EMAIL_TO):', process.env.EMAIL_TO);
  console.log('- SMTP Host:', process.env.SMTP_HOST);
  console.log('- SMTP User:', process.env.SMTP_USER);
  console.log('');

  // Test data
  const testLead = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(000) 000-0000',
    buyOrSell: 'buy',
    propertyType: 'single-family',
    priceRange: '$300k-$500k',
    timeline: 'asap'
  };

  console.log('📝 Test Lead Data:');
  console.log(JSON.stringify(testLead, null, 2));
  console.log('');

  try {
    console.log('🚀 Submitting to API endpoint...');
    const response = await fetch('http://localhost:3000/api/submit-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testLead),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Form submission successful!');
      console.log('Response:', result);
      console.log('');
      console.log('📬 Email should be sent to:', process.env.EMAIL_TO);
      console.log('');
      console.log('🎉 Test completed! Check chris@homemine.com inbox for the notification email.');
    } else {
      console.error('❌ Form submission failed!');
      console.error('Status:', response.status);
      console.error('Error:', result);
    }
  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    console.log('');
    console.log('💡 Make sure the dev server is running: npm run dev');
  }
}

testFormSubmission();
