/**
 * Microsoft Graph API Email Service
 * 
 * SETUP INSTRUCTIONS:
 * 1. Install: npm install @microsoft/microsoft-graph-client @azure/identity
 * 2. Register app in Azure Portal: https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps/ApplicationsListBlade
 * 3. Add API permissions: Mail.Send
 * 4. Create client secret
 * 5. Add to .env.local:
 *    MICROSOFT_TENANT_ID=your_tenant_id
 *    MICROSOFT_CLIENT_ID=your_client_id
 *    MICROSOFT_CLIENT_SECRET=your_client_secret
 *    MICROSOFT_SENDER_EMAIL=noreply@yourdomain.com
 */

import { Client } from '@microsoft/microsoft-graph-client';
import { ClientSecretCredential } from '@azure/identity';
import 'isomorphic-fetch';

// Initialize Microsoft Graph client
function getGraphClient() {
  const credential = new ClientSecretCredential(
    process.env.MICROSOFT_TENANT_ID!,
    process.env.MICROSOFT_CLIENT_ID!,
    process.env.MICROSOFT_CLIENT_SECRET!
  );

  return Client.initWithMiddleware({
    authProvider: {
      getAccessToken: async () => {
        const token = await credential.getToken('https://graph.microsoft.com/.default');
        return token.token;
      },
    },
  });
}

export async function sendEmailViaMicrosoft(
  to: string,
  subject: string,
  html: string,
  replyTo?: string
) {
  try {
    const client = getGraphClient();
    const senderEmail = process.env.MICROSOFT_SENDER_EMAIL || 'noreply@yourdomain.com';

    const message = {
      message: {
        subject: subject,
        body: {
          contentType: 'HTML',
          content: html,
        },
        toRecipients: [
          {
            emailAddress: {
              address: to,
            },
          },
        ],
        ...(replyTo && {
          replyTo: [
            {
              emailAddress: {
                address: replyTo,
              },
            },
          ],
        }),
      },
      saveToSentItems: 'true',
    };

    // Send email using the sender's mailbox
    await client
      .api(`/users/${senderEmail}/sendMail`)
      .post(message);

    console.log('Email sent successfully via Microsoft Graph API');
    return { success: true };
  } catch (error) {
    console.error('Error sending email via Microsoft Graph:', error);
    return { success: false, error };
  }
}

// Alternative: Send with attachments
export async function sendEmailWithAttachments(
  to: string,
  subject: string,
  html: string,
  attachments: Array<{ name: string; contentType: string; contentBytes: string }>,
  replyTo?: string
) {
  try {
    const client = getGraphClient();
    const senderEmail = process.env.MICROSOFT_SENDER_EMAIL || 'noreply@yourdomain.com';

    const message = {
      message: {
        subject: subject,
        body: {
          contentType: 'HTML',
          content: html,
        },
        toRecipients: [
          {
            emailAddress: {
              address: to,
            },
          },
        ],
        attachments: attachments.map(att => ({
          '@odata.type': '#microsoft.graph.fileAttachment',
          name: att.name,
          contentType: att.contentType,
          contentBytes: att.contentBytes,
        })),
        ...(replyTo && {
          replyTo: [
            {
              emailAddress: {
                address: replyTo,
              },
            },
          ],
        }),
      },
      saveToSentItems: 'true',
    };

    await client
      .api(`/users/${senderEmail}/sendMail`)
      .post(message);

    console.log('Email with attachments sent successfully');
    return { success: true };
  } catch (error) {
    console.error('Error sending email with attachments:', error);
    return { success: false, error };
  }
}
