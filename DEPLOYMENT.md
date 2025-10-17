# Deployment Guide

## Quick Start

The CJ Real Estate website is now ready to run! The development server is currently running at:
- Local: http://localhost:3000
- Network: http://192.0.0.2:3000

## Running Locally

```bash
npm run dev
```

Visit http://localhost:3000 to see the website.

## Building for Production

```bash
npm run build
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel will automatically detect Next.js and deploy

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`

### Option 3: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t cj-real-estate .
docker run -p 3000:3000 cj-real-estate
```

## Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://your-api.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Chatbot (if using Intercom or Tidio)
NEXT_PUBLIC_INTERCOM_APP_ID=your_app_id
```

## Post-Deployment Checklist

- [ ] Update domain in `app/sitemap.ts` and `app/robots.ts`
- [ ] Configure custom domain in hosting provider
- [ ] Set up SSL certificate (usually automatic)
- [ ] Configure environment variables
- [ ] Test all form submissions
- [ ] Verify chatbot integration
- [ ] Set up Google Analytics
- [ ] Test on multiple devices and browsers
- [ ] Run Lighthouse audit
- [ ] Set up error monitoring (Sentry)

## Performance Optimization

The site is already optimized with:
- Next.js Image optimization
- Code splitting
- Lazy loading
- Tailwind CSS purging
- Server-side rendering

Expected Lighthouse scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## Monitoring

Consider setting up:
- Google Analytics 4 for traffic tracking
- Sentry for error monitoring
- Hotjar for user behavior analysis
- Uptime monitoring (UptimeRobot, Pingdom)

## Support

For issues or questions:
- Check the README.md for documentation
- Review Next.js documentation: https://nextjs.org/docs
- Check the GitHub issues (if applicable)
