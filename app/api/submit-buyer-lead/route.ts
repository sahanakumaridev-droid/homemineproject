import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.email || !data.firstName || !data.lastName || !data.phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Determine lead type
    const leadType = data.buyOrSell === 'buy' ? 'BUYER LEAD' : 'SELLER LEAD';

    // Create email transporter using Microsoft 365 SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.office365.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // STARTTLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false,
      },
    });

    // Build HTML email
    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{font-family:Arial,sans-serif;line-height:1.6;color:#333;background:#f4f4f4;margin:0;padding:20px}
.container{max-width:600px;margin:0 auto;background:white;border-radius:10px;padding:30px;box-shadow:0 2px 10px rgba(0,0,0,0.1)}
.header{background:#2563eb;color:white;padding:20px;text-align:center;border-radius:10px;margin-bottom:20px}
.badge{background:#10b981;color:white;padding:5px 15px;border-radius:15px;font-size:12px;font-weight:bold;display:inline-block;margin-top:10px}
.info{margin:10px 0;padding:15px;background:#f9f9f9;border-radius:5px;border-left:4px solid #2563eb}
.label{font-weight:bold;color:#2563eb;display:block;margin-bottom:5px}
.value{color:#333}
.footer{margin-top:30px;padding:20px;background:#1f2937;color:white;text-align:center;border-radius:10px}
</style>
</head>
<body>
<div class="container">
<div class="header">
<h1>HomeMine Real Estate</h1>
<p style="margin:5px 0;">New Lead Submission</p>
<span class="badge">${leadType}</span>
</div>

<div class="info">
<span class="label">Name:</span>
<span class="value">${data.firstName} ${data.lastName}</span>
</div>

<div class="info">
<span class="label">Email:</span>
<span class="value"><a href="mailto:${data.email}">${data.email}</a></span>
</div>

<div class="info">
<span class="label">Phone:</span>
<span class="value"><a href="tel:${data.phone}">${data.phone}</a></span>
</div>

${data.address ? `<div class="info">
<span class="label">Address:</span>
<span class="value">${data.address}</span>
</div>` : ''}

${data.buyOrSell ? `<div class="info">
<span class="label">Looking to:</span>
<span class="value"><strong>${data.buyOrSell.toUpperCase()}</strong></span>
</div>` : ''}

${data.propertyType ? `<div class="info">
<span class="label">Property Type:</span>
<span class="value">${data.propertyType}</span>
</div>` : ''}

${data.priceRange ? `<div class="info">
<span class="label">Price Range:</span>
<span class="value">${data.priceRange}</span>
</div>` : ''}

${data.timeline ? `<div class="info">
<span class="label">Timeline:</span>
<span class="value">${data.timeline}</span>
</div>` : ''}

${data.preApproved ? `<div class="info">
<span class="label">Pre-Approved:</span>
<span class="value">${data.preApproved}</span>
</div>` : ''}

${data.message ? `<div class="info">
<span class="label">Message:</span>
<span class="value">${data.message}</span>
</div>` : ''}

<div class="footer">
<p style="margin:5px 0;"><strong>HomeMine Real Estate</strong></p>
<p style="margin:5px 0;font-size:14px;">Submitted: ${new Date().toLocaleString()}</p>
</div>
</div>
</body>
</html>`;

    // Send email to all recipients (guaranteed delivery)
    const emailFrom = process.env.EMAIL_FROM || 'chris@homemine.com';
    const emailTo = process.env.EMAIL_TO || 'homemineinfo@gmail.com';
    const emailCC = process.env.EMAIL_CC || 'chrisjonesdre@gmail.com';
    
    // Combine all recipients into a single array
    const toRecipients = emailTo.split(',').map(e => e.trim()).filter(Boolean);
    const ccRecipients = emailCC.split(',').map(e => e.trim()).filter(Boolean);
    const allRecipients = [...toRecipients, ...ccRecipients].join(', ');
    
    console.log('Sending email to:', allRecipients);
    
    await transporter.sendMail({
      from: `HomeMine Real Estate <${emailFrom}>`,
      to: allRecipients,
      replyTo: data.email,
      subject: `New HomeMine Seller Lead: ${data.firstName} ${data.lastName}`,
      html: html,
    });

    return NextResponse.json({ success: true, message: 'Lead submitted successfully' });
  } catch (error) {
    console.error('Email submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
