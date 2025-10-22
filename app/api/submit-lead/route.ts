import { NextRequest, NextResponse } from 'next/server';
import { fullFormSchema } from '@/lib/validations/formSchemas';
import { z } from 'zod';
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
      ${Object.entries(data).map(([key, value]) => {
        if (key === 'submittedAt') return '';
        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        return `
          <div class="field">
            <div class="field-label">${label}</div>
            <div class="field-value">${value || 'N/A'}</div>
          </div>
        `;
      }).join('')}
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
    
    // Validate the request body
    const validatedData = fullFormSchema.parse(body);
    
    console.log('Lead submitted:', validatedData);
    
    // Send email notification to sana@zeorbit.com
    try {
      const emailHTML = createEmailHTML(validatedData);
      const subject = `New HomeMine Lead Submission`;
      const recipientEmail = process.env.EMAIL_TO || 'sana@zeorbit.com';
      
      await sendEmail(recipientEmail, subject, emailHTML);
      console.log(`Email sent successfully to ${recipientEmail}`);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead submitted successfully',
        data: validatedData 
      },
      { status: 200 }
    );
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed', 
          details: error.errors 
        },
        { status: 400 }
      );
    }
    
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
