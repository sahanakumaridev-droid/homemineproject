import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

/**
 * Production Email Test Endpoint
 * 
 * Usage:
 *   POST /api/test-email
 *   Body: { "provider": "gmail" | "brevo" | "default", "to": "test@example.com" }
 * 
 * Or test via browser:
 *   GET /api/test-email?provider=gmail&to=test@example.com
 */

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

const configs: Record<string, EmailConfig | null> = {
  gmail: process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD ? {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  } : null,
  
  brevo: process.env.BREVO_USER && process.env.BREVO_SMTP_KEY ? {
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.BREVO_USER,
      pass: process.env.BREVO_SMTP_KEY,
    },
  } : null,
  
  default: process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  } : null,
};

async function testEmailProvider(provider: string, recipient: string) {
  const config = configs[provider];
  
  if (!config) {
    return {
      success: false,
      error: `Provider "${provider}" not configured. Check environment variables.`,
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      ...config,
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Verify connection
    await transporter.verify();

    // Send test email
    const info = await transporter.sendMail({
      from: `"HomeMine Test" <${config.auth.user}>`,
      to: recipient,
      subject: '🚀 Production Email Test - HomeMine',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Email Configuration Test</h2>
          <p>This is a test email from your HomeMine production server.</p>
          <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Test Details:</strong></p>
            <ul>
              <li>Provider: ${provider}</li>
              <li>Timestamp: ${new Date().toISOString()}</li>
              <li>SMTP Host: ${config.host}:${config.port}</li>
            </ul>
          </div>
          <p style="color: #16a34a;">✅ If you received this email, your SMTP configuration is working correctly!</p>
        </div>
      `,
      text: `Production email test from HomeMine using ${provider}. If you received this, your SMTP is working!`,
    });

    return {
      success: true,
      messageId: info.messageId,
      provider,
      recipient,
      timestamp: new Date().toISOString(),
    };
  } catch (error: any) {
    console.error(`Email test failed for ${provider}:`, error);
    return {
      success: false,
      error: error.message,
      code: error.code,
      provider,
    };
  }
}

// Handle GET requests (for browser testing)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const provider = searchParams.get('provider') || 'default';
  const to = searchParams.get('to') || process.env.TEST_EMAIL || process.env.SMTP_USER;

  if (!to) {
    return NextResponse.json(
      { error: 'No recipient specified. Add ?to=email@example.com or set TEST_EMAIL env var' },
      { status: 400 }
    );
  }

  const result = await testEmailProvider(provider, to);
  
  return NextResponse.json(result, { 
    status: result.success ? 200 : 500 
  });
}

// Handle POST requests
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { provider = 'default', to } = body;

    if (!to) {
      return NextResponse.json(
        { error: 'Recipient email is required in request body' },
        { status: 400 }
      );
    }

    const result = await testEmailProvider(provider, to);
    
    return NextResponse.json(result, { 
      status: result.success ? 200 : 500 
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Invalid request body', details: error.message },
      { status: 400 }
    );
  }
}
