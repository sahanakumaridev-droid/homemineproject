import { NextRequest, NextResponse } from 'next/server';
import { simpleLeadSchema } from '@/lib/validations/formSchemas';
import { z } from 'zod';
import { sendEmail } from '@/lib/email';

// Email template for HomeMine with compact table format
const createEmailHTML = (data: any) => {
  // Helper function to capitalize first letter of each word
  const capitalizeValue = (value: string): string => {
    if (!value || value === 'undefined' || value === 'null') return '';
    const strValue = String(value);
    // Special handling for specific values
    if (strValue === 'asap') return 'ASAP';
    if (strValue.includes('-')) {
      return strValue.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join('-');
    }
    return strValue.split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
  };
  
  // Create field list with proper formatting
  const fieldMapping: { [key: string]: { label: string; isLink?: boolean; linkType?: string } } = {
    firstName: { label: 'First Name' },
    lastName: { label: 'Last Name' },
    fullName: { label: 'Full Name' },
    email: { label: 'Email', isLink: true, linkType: 'email' },
    phone: { label: 'Phone Number', isLink: true, linkType: 'tel' },
    buyOrSell: { label: 'Looking to' },
    propertyType: { label: 'Property Type' },
    priceRange: { label: 'Price Range' },
    timeline: { label: 'Timeline' },
    zipCode: { label: 'Zip Code' },
  };

  const entries = Object.entries(data)
    .filter(([key]) => key !== 'submittedAt' && fieldMapping[key])
    .filter(([_, value]) => value && String(value).trim() !== '')
    .map(([key, value]) => {
      const field = fieldMapping[key];
      const strValue = String(value || '');
      
      let formattedValue;
      if (field.isLink && field.linkType === 'email') {
        formattedValue = `<a href="mailto:${strValue}" style="color: #2563eb; text-decoration: none;">${strValue}</a>`;
      } else if (field.isLink && field.linkType === 'tel') {
        formattedValue = `<a href="tel:${strValue}" style="color: #2563eb; text-decoration: none;">${strValue}</a>`;
      } else if (key === 'buyOrSell') {
        formattedValue = `<strong>${strValue.toUpperCase()}</strong>`;
      } else {
        formattedValue = capitalizeValue(strValue);
      }
      
      return { label: field.label, value: formattedValue };
    });
  
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.4; color: #333; background-color: #f4f4f4; margin: 0; padding: 10px; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #2563eb 0%, #f97316 100%); color: white; padding: 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 22px; font-weight: bold; }
    .header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.9; }
    .content { padding: 15px; }
    .info-table { width: 100%; border-collapse: collapse; border: 1px solid #e5e7eb; font-size: 14px; }
    .info-table tr { border-bottom: 1px solid #e5e7eb; }
    .info-table tr:last-child { border-bottom: none; }
    .info-table td { padding: 8px 10px; vertical-align: top; }
    .info-table td:first-child { font-weight: bold; color: #1f2937; width: 35%; background: #f9fafb; }
    .info-table td:last-child { color: #4b5563; width: 65%; }
    .footer { background: #1f2937; color: white; padding: 15px; text-align: center; font-size: 12px; }
    .footer p { margin: 3px 0; }
    .badge { display: inline-block; padding: 4px 12px; background: #10b981; color: white; border-radius: 15px; font-size: 11px; font-weight: bold; margin-top: 5px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏠 HomeMine Real Estate</h1>
      <p>New Lead Submission</p>
      <span class="badge">NEW LEAD</span>
    </div>
    
    <div class="content">
      <table class="info-table">
        ${entries.map(entry => `
            <tr>
              <td>${entry.label}</td>
              <td>${entry.value}</td>
            </tr>
          `).join('')}
      </table>
    </div>
    
    <div class="footer">
      <p style="margin: 0;"><strong>HomeMine Real Estate</strong></p>
      <p style="margin: 3px 0; opacity: 0.8;">Submitted: ${new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })}</p>
    </div>
  </div>
</body>
</html>
  `;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Basic validation for new streamlined form
    if (!body.email || (!body.firstName || !body.lastName) || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: firstName, lastName, email, and phone are required',
        },
        { status: 400 }
      );
    }

    // Combine firstName and lastName
    const fullName = `${body.firstName || ''} ${body.lastName || ''}`.trim();
    const validatedData = { ...body, fullName };
    
    console.log('Lead submitted:', validatedData);
    
    // Send email notification to chris@homemine.com
    try {
      const emailHTML = createEmailHTML(validatedData);
      const subject = `New HomeMine Lead: ${fullName} - ${body.buyOrSell === 'buy' ? 'Buyer' : 'Seller'}`;
      const recipientEmail = process.env.EMAIL_TO || 'chris@homemine.com';
      
      await sendEmail(recipientEmail, subject, emailHTML);
      console.log(`Email sent successfully to ${recipientEmail}`);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead submitted successfully',
        data: validatedData 
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'An unexpected error occurred' 
      },
      { status: 500 }
    );
  }
}
