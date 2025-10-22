import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

// Email template for HomeMine
const createEmailHTML = (data: any) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #2563eb 0%, #f97316 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .header h1 { margin: 0; font-size: 28px; }
    .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
    .field { margin-bottom: 15px; padding: 12px; background: white; border-radius: 6px; border-left: 4px solid #2563eb; }
    .field-label { font-weight: bold; color: #1f2937; margin-bottom: 5px; }
    .field-value { color: #4b5563; }
    .footer { background: #1f2937; color: white; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🏠 HomeMine Real Estate</h1>
      <p style="margin: 10px 0 0 0;">New Lead Submission</p>
    </div>
    <div class="content">
      <div class="field">
        <div class="field-label">Full Name</div>
        <div class="field-value">${data.fullName || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Email</div>
        <div class="field-value">${data.email || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Phone Number</div>
        <div class="field-value">${data.phone || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Zip Code</div>
        <div class="field-value">${data.zipCode || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Address</div>
        <div class="field-value">${data.address || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Are you looking to buy or sell?</div>
        <div class="field-value">${data.buyOrSell || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">What type of property are you looking to ${data.buyOrSell}?</div>
        <div class="field-value">${data.propertyType || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Approximately, how much are you looking to ${data.buyOrSell === 'sell' ? 'sell for' : 'spend'}?</div>
        <div class="field-value">${data.priceRange || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Approximately, how quickly do you want to ${data.buyOrSell}?</div>
        <div class="field-value">${data.timeline || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Where are you in your ${data.buyOrSell === 'sell' ? 'selling process' : 'home search'}?</div>
        <div class="field-value">${data.searchStage || 'N/A'}</div>
      </div>
      ${data.buyOrSell === 'buy' ? `
      <div class="field">
        <div class="field-label">Are you already preapproved or prequalified for a mortgage?</div>
        <div class="field-value">${data.preapproved || 'N/A'}</div>
      </div>
      <div class="field">
        <div class="field-label">Would you like to speak with a mortgage professional to discuss your options?</div>
        <div class="field-value">${data.mortgageProfessional || 'N/A'}</div>
      </div>
      ` : ''}
    </div>
    <div class="footer">
      <p style="margin: 0;">Thanks,<br><strong>HomeMine Real Estate</strong></p>
      <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.8;">Submitted at: ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
  `;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.email || !body.fullName || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: email, fullName, or phone',
        },
        { status: 400 }
      );
    }

    // Log the submission
    console.log('Buyer lead submitted:', body);

    // Send email notification
    try {
      const emailHTML = createEmailHTML(body);
      const subject = `New HomeMine Lead: ${body.fullName} - ${body.buyOrSell === 'buy' ? 'Buyer' : 'Seller'}`;
      const recipientEmail = process.env.EMAIL_TO || 'sana@zeorbit.com';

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
