// Send a test lead to see the actual email
const testLead = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "555-123-4567",
  buyOrSell: "buy",
  propertyType: "single-family",
  priceRange: "$300k-$500k",
  timeline: "1-3 months",
  zipCode: "90210"
};

console.log('📧 Sending test lead submission...\n');
console.log('Lead Data:', JSON.stringify(testLead, null, 2));
console.log('\n🔄 Submitting to API...\n');

fetch('http://localhost:3001/api/submit-lead', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(testLead),
})
  .then(res => res.json())
  .then(data => {
    console.log('✅ API Response:', data);
    console.log('\n📬 Check your inbox at: chris@homemine.com');
    console.log('📧 Email should be from: chris@homemine.com');
    console.log('📝 Subject: New HomeMine Lead: John Doe - Buyer');
  })
  .catch(error => {
    console.error('❌ Error:', error.message);
  });
