/**
 * Resend Email Service - Guaranteed Inbox Delivery
 * 
 * SETUP INSTRUCTIONS:
 * 1. Install: npm install resend
 * 2. Add to .env.local: RESEND_API_KEY=re_your_key_here
 * 3. Uncomment the code below
 * 4. Update API routes to use this instead of lib/email.ts
 */

// Uncomment after installing resend package:
/*
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
*/

// Placeholder until Resend is installed
const resend: any = null;

export async function sendEmailViaResend(to: string, subject: string, html: string, replyTo?: string) {
  if (!resend) {
    throw new Error('Resend not installed. Run: npm install resend');
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'HomeMine Real Estate <noreply@homemine.com>',
      to: [to],
      subject: subject,
      html: html,
      replyTo: replyTo,
      tags: [
        {
          name: 'category',
          value: 'lead-submission',
        },
      ],
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error };
    }

    console.log('Email sent successfully via Resend:', data?.id);
    return { success: true, messageId: data?.id };
  } catch (error) {
    console.error('Error sending email via Resend:', error);
    return { success: false, error };
  }
}

// Alternative: Send with custom domain
export async function sendEmailWithCustomDomain(
  to: string,
  subject: string,
  html: string,
  replyTo?: string
) {
  if (!resend) {
    throw new Error('Resend not installed. Run: npm install resend');
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'noreply@homemine.com', // Your verified domain
      to: [to],
      subject: subject,
      html: html,
      replyTo: replyTo,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error };
    }

    console.log('Email sent successfully:', data?.id);
    return { success: true, messageId: data?.id };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
}
