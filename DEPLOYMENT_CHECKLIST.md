# HomeMine Deployment Checklist

## Pre-Deployment

- [ ] Test the application locally (`npm run dev`)
- [ ] Test form submissions
- [ ] Verify email sending works
- [ ] Check all pages load correctly
- [ ] Test on mobile devices
- [ ] Run production build (`npm run build`)
- [ ] Fix any build errors

## Environment Variables Required

- [ ] `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - Google Maps API key
- [ ] `GMAIL_USER` - Gmail address for sending emails
- [ ] `GMAIL_APP_PASSWORD` - Gmail App Password (16 characters)
- [ ] `EMAIL_TO` - Recipient email (sana@zeorbit.com)

## Gmail Setup

- [ ] Enable 2-Step Verification on Gmail
- [ ] Generate App Password at https://myaccount.google.com/apppasswords
- [ ] Test email sending locally
- [ ] Verify emails arrive at recipient

## Deployment Steps

### For Vercel (Recommended)

- [ ] Push code to GitHub/GitLab
- [ ] Connect repository to Vercel
- [ ] Add environment variables in Vercel
- [ ] Deploy to production
- [ ] Test live site
- [ ] Configure custom domain (optional)

### For GoDaddy

- [ ] Choose deployment method (VPS, Static, or Vercel+Domain)
- [ ] Follow appropriate guide
- [ ] Configure DNS settings
- [ ] Wait for DNS propagation
- [ ] Test live site

## Post-Deployment

- [ ] Test all forms on live site
- [ ] Verify emails are received
- [ ] Check Google Maps integration
- [ ] Test on multiple devices
- [ ] Check page load speeds
- [ ] Set up monitoring/analytics
- [ ] Configure SSL certificate
- [ ] Test contact phone number
- [ ] Verify all links work

## SEO & Performance

- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics (optional)
- [ ] Test site speed with PageSpeed Insights
- [ ] Verify meta tags and descriptions
- [ ] Check mobile responsiveness

## Security

- [ ] Ensure .env.local is in .gitignore
- [ ] Never commit sensitive credentials
- [ ] Use HTTPS only
- [ ] Keep dependencies updated

## Maintenance

- [ ] Set up automatic backups
- [ ] Monitor error logs
- [ ] Check email delivery regularly
- [ ] Update content as needed
- [ ] Keep Next.js and dependencies updated

## Quick Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Google Maps API**: https://console.cloud.google.com/
- **Gmail App Passwords**: https://myaccount.google.com/apppasswords
- **GoDaddy DNS**: https://dcc.godaddy.com/manage/dns

## Support Contacts

- **Technical Issues**: Check deployment guides
- **Email Issues**: Verify Gmail App Password
- **Domain Issues**: Contact GoDaddy support
- **Hosting Issues**: Contact Vercel support

---

## Recommended: Vercel Deployment

For the best experience with HomeMine:

1. Deploy to Vercel (free)
2. Point your GoDaddy domain to Vercel
3. Enjoy automatic deployments and scaling

See `DEPLOYMENT_VERCEL.md` for detailed instructions.
