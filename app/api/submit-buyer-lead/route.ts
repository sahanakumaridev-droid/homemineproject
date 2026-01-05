import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

// Email template for HomeMine with compact table format
const createEmailHTML = (data: any) => {
  // Helper function to capitalize first letter of each word
  const capitalizeValue = (value: string): string => {
    if (!value) return 'N/A';
    // Special handling for specific fields
    if (value === 'asap') return 'ASAP';
    if (value.includes('-')) {
      // Handle hyphenated values like "single-family" -> "Single-Family"
      return value.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join('-');
    }
    // Capitalize first letter of each word
    return value.split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
  };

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
      <span class="badge">${data.buyOrSell === 'buy' ? 'BUYER LEAD' : 'SELLER LEAD'}</span>
    </div>
    
    <div class="content">
      <table class="info-table">
        ${data.address ? `
        <tr>
          <td>Property Address</td>
          <td><strong>${data.address}</strong></td>
        </tr>
        ` : ''}
        <tr>
          <td>Full Name</td>
          <td>${capitalizeValue((data.firstName || '') + ' ' + (data.lastName || ''))}</td>
        </tr>
        <tr>
          <td>Email</td>
          <td><a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email || 'N/A'}</a></td>
        </tr>
        <tr>
          <td>Phone Number</td>
          <td><a href="tel:${data.phone}" style="color: #2563eb; text-decoration: none;">${data.phone || 'N/A'}</a></td>
        </tr>
        <tr>
          <td>Looking to</td>
          <td><strong>${data.buyOrSell ? data.buyOrSell.toUpperCase() : 'N/A'}</strong></td>
        </tr>
        <tr>
          <td>Property Type</td>
          <td>${capitalizeValue(data.propertyType || '')}</td>
        </tr>
        <tr>
          <td>Price Range</td>
          <td>${capitalizeValue(data.priceRange || '')}</td>
        </tr>
        <tr>
          <td>Timeline</td>
          <td>${capitalizeValue(data.timeline || '')}</td>
        </tr>
        <tr>
          <td>Current Stage</td>
          <td>${capitalizeValue(data.searchStage || '')}</td>
        </tr>
        ${data.buyOrSell === 'buy' ? `
        <tr>
          <td>Pre-approved/Pre-qualified?</td>
          <td>${capitalizeValue(data.preapproved || '')}</td>
        </tr>
        <tr>
          <td>Wants Mortgage Professional?</td>
          <td>${capitalizeValue(data.mortgageProfessional || '')}</td>
        </tr>
        ` : ''}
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

    // Basic validation - updated for new form structure
    if (!body.email || (!body.fullName && (!body.firstName || !body.lastName)) || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: email, name, or phone',
        },
        { status: 400 }
      );
    }

    // Combine firstName and lastName if fullName is not provided
    const fullName = body.fullName || `${body.firstName || ''} ${body.lastName || ''}`.trim();

    // Log the submission
    console.log('Buyer lead submitted:', body);

    // Send email notification
    try {
      const emailHTML = createEmailHTML(body);
      const subject = `New HomeMine Lead: ${fullName} - ${body.buyOrSell === 'buy' ? 'Buyer' : 'Seller'}`;
      const recipientEmail = process.env.EMAIL_TO || 'chris@homemine.com';

      await sendEmail(recipientEmail, subject, emailHTML);
      console.log(`Email sent successfully to ${recipientEmail}`);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: 'Lead submitted successfully',
        data: body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
