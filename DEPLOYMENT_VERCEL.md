# Deploying HomeMine to Vercel

Vercel is the recommended platform for Next.js applications (created by the Next.js team).

## Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free at https://vercel.com)

## Step 1: Push Code to Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - HomeMine Real Estate"

# Add remote repository (replace with your repo URL)
git remote add origin https://github.com/yourusername/homemine.git

# Push to GitHub
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign in
2. Click "Add New Project"
3. Import your Git repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Step 3: Configure Environment Variables

1. Go to your project on Vercel Dashboard
2. Click "Settings" → "Environment Variables"
3. Add the following variables:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
EMAIL_TO=sana@zeorbit.com
```

4. Click "Save"
5. Redeploy the project (Vercel will auto-redeploy)

## Step 4: Custom Domain (Optional)

1. Go to "Settings" → "Domains"
2. Add your custom domain (e.g., homemine.com)
3. Follow DNS configuration instructions
4. Vercel will automatically provision SSL certificate

## Automatic Deployments

Vercel automatically deploys:
- **Production**: When you push to `main` branch
- **Preview**: When you create a pull request

## Monitoring

- View deployment logs in Vercel Dashboard
- Check Analytics for traffic insights
- Monitor function execution times

## Troubleshooting

**Build fails?**
- Check build logs in Vercel Dashboard
- Ensure all dependencies are in package.json
- Verify environment variables are set

**Email not working?**
- Verify GMAIL_USER and GMAIL_APP_PASSWORD are correct
- Check function logs for errors
- Ensure 2-Step Verification is enabled on Gmail

## Benefits of Vercel

✅ Zero configuration deployment
✅ Automatic HTTPS/SSL
✅ Global CDN
✅ Automatic scaling
✅ Preview deployments for PRs
✅ Built-in analytics
✅ Serverless functions support
✅ Free tier available

## Cost

- **Hobby (Free)**: Perfect for personal projects
- **Pro ($20/month)**: For commercial projects
- **Enterprise**: Custom pricing

Your HomeMine site will be live at: `https://your-project.vercel.app`
