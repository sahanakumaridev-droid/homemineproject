# Deploying HomeMine to GoDaddy

GoDaddy hosting requires additional setup since it's primarily designed for traditional hosting. Here's how to deploy your Next.js app.

## Important Note

⚠️ **GoDaddy shared hosting does NOT support Node.js applications directly.**

You have 3 options:

### Option 1: GoDaddy VPS/Dedicated Server (Recommended)
### Option 2: Export as Static Site (Limited Features)
### Option 3: Use Vercel + Point Domain to Vercel

---

## Option 1: GoDaddy VPS/Dedicated Server

If you have a GoDaddy VPS or Dedicated Server with Node.js support:

### Step 1: Prepare Your Server

```bash
# SSH into your GoDaddy server
ssh username@your-server-ip

# Install Node.js (if not installed)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt-get install nginx
```

### Step 2: Upload Your Code

```bash
# On your local machine, create a production build
npm run build

# Create a tarball
tar -czf homemine.tar.gz .next node_modules package.json package-lock.json public

# Upload to server (replace with your details)
scp homemine.tar.gz username@your-server-ip:/var/www/homemine/

# On server, extract
cd /var/www/homemine
tar -xzf homemine.tar.gz
```

### Step 3: Set Environment Variables

```bash
# Create .env.production file on server
nano .env.production
```

Add:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
EMAIL_TO=sana@zeorbit.com
```

### Step 4: Start the Application

```bash
# Start with PM2
pm2 start npm --name "homemine" -- start

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### Step 5: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/homemine
```

Add:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/homemine /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: Setup SSL with Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Option 2: Static Export (Limited Features)

⚠️ **This will disable:**
- API routes (form submissions won't work)
- Server-side rendering
- Dynamic features

### Step 1: Configure for Static Export

Update `next.config.js`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
```

### Step 2: Build Static Site

```bash
npm run build
```

This creates an `out` folder with static files.

### Step 3: Upload to GoDaddy

1. Login to GoDaddy cPanel
2. Go to File Manager
3. Navigate to `public_html`
4. Upload all files from the `out` folder
5. Your site will be live at your domain

⚠️ **Note:** Form submissions won't work. You'll need to use a third-party form service like:
- Formspree
- Netlify Forms
- Google Forms

---

## Option 3: Use Vercel + Point Domain (RECOMMENDED)

This is the easiest and most reliable option:

### Step 1: Deploy to Vercel
Follow the instructions in `DEPLOYMENT_VERCEL.md`

### Step 2: Point GoDaddy Domain to Vercel

1. **Login to GoDaddy**
2. Go to "My Products" → "Domains"
3. Click "DNS" next to your domain
4. **Add these DNS records:**

```
Type: A
Name: @
Value: 76.76.21.21
TTL: 600 seconds

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 600 seconds
```

5. **In Vercel Dashboard:**
   - Go to your project → Settings → Domains
   - Add your GoDaddy domain
   - Follow verification instructions

6. **Wait for DNS propagation** (can take 24-48 hours)

### Benefits of This Approach

✅ Full Next.js features work
✅ Automatic SSL
✅ Global CDN
✅ No server management
✅ Automatic deployments
✅ Better performance

---

## Comparison

| Feature | VPS | Static Export | Vercel + Domain |
|---------|-----|---------------|-----------------|
| Full Next.js | ✅ | ❌ | ✅ |
| API Routes | ✅ | ❌ | ✅ |
| Easy Setup | ❌ | ✅ | ✅ |
| Cost | $$$ | $ | Free-$$ |
| Maintenance | High | Low | None |
| Performance | Good | Good | Excellent |

## Recommendation

**For HomeMine, use Option 3 (Vercel + GoDaddy Domain)**

This gives you:
- All features working (forms, emails, etc.)
- Professional hosting
- Easy updates
- Better performance
- Lower cost

---

## Support

If you need help:
- GoDaddy Support: https://www.godaddy.com/help
- Vercel Support: https://vercel.com/support
- Next.js Docs: https://nextjs.org/docs
