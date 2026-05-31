// Test script for buyer lead submission with all recipients
require('dotenv').config({ path: '.env.local' });

async function testBuyerLead() {
  console.log('🧪 Testing Buyer Lead Submission\n');
  
  console.log('📧 Email Configuration:');
  console.log('- EMAIL_TO:', process.env.EMAIL_TO);
  console.log('- EMAIL_CC:', process.env.EMAIL_CC);
  console.log('- SMTP Host:', process.env.SMTP_HOST);
  console.log('- SMTP User:', process.env.SMTP_USER);
  console.log('');

  // Test data
  const testLead = {
    firstName: 'Test',
    lastName: 'Buyer',
    email: 'testbuyer@example.com',
    phone: '(000) 000-0000',
    buyOrSell: 'buy',
    propertyType: 'single-family',
    priceRange: '$300k-$500k',
    timeline: 'asap',
    address: '123 Test Street, Test City, CA 90210',
    message: 'This is a test submission to verify all recipients receive the email'
  };

  console.log('📝 Test Lead Data:');
  console.log(JSON.stringify(testLead, null, 2));
  console.log('');

  try {
    console.log('🚀 Submitting to buyer lead API endpoint...');
    const response = await fetch('http://localhost:3000/api/submit-buyer-lead', {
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
      console.log('📬 Email should be sent to ALL recipients:');
      console.log('   - chris@homemine.com');
      console.log('   - homemineinfo@gmail.com');
      console.log('   - chrisjonesdre@gmail.com');
      console.log('');
      console.log('🎉 Test completed! Check all three inboxes for the notification email.');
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

testBuyerLead();
