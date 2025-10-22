# Gmail SMTP Setup for HomeMine

## Steps to Enable Email Notifications

### 1. Enable 2-Step Verification on Gmail
1. Go to your Google Account: https://myaccount.google.com/
2. Click on "Security" in the left sidebar
3. Under "Signing in to Google", click on "2-Step Verification"
4. Follow the steps to enable it

### 2. Generate an App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select "Mail" as the app
3. Select "Other (Custom name)" as the device
4. Enter "HomeMine Website" as the name
5. Click "Generate"
6. Copy the 16-character password (it will look like: `xxxx xxxx xxxx xxxx`)

### 3. Update .env.local File
Open `.env.local` and add your credentials:

```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx
```

**Important:** 
- Use the 16-character App Password, NOT your regular Gmail password
- Remove any spaces from the App Password
- Keep this file secure and never commit it to Git

### 4. Test the Email
1. Restart your development server: `npm run dev`
2. Submit a test form on your website
3. Check if email arrives at sana@zeorbit.com

### Troubleshooting

**Email not sending?**
- Verify 2-Step Verification is enabled
- Double-check the App Password (no spaces)
- Make sure GMAIL_USER is correct
- Check server console for error messages

**"Invalid login" error?**
- Regenerate the App Password
- Make sure you're using App Password, not regular password

**Emails going to spam?**
- This is normal for new senders
- Mark the first email as "Not Spam"
- Consider using a professional email service for production

### Production Recommendations

For production, consider using:
- **Resend** (https://resend.com) - Modern, developer-friendly
- **SendGrid** (https://sendgrid.com) - Reliable, scalable
- **AWS SES** (https://aws.amazon.com/ses/) - Cost-effective

Gmail SMTP is great for development but has sending limits (500 emails/day).
