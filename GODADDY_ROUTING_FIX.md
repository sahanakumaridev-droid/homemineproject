# GoDaddy Routing Fix - Complete Guide

## Problem
When accessing routes like `domain.com/profile` directly or refreshing the page, GoDaddy returns a 500 Internal Server Error. This happens because Apache doesn't know how to handle Next.js client-side routing.

## Solution
Added `.htaccess` file to handle URL rewriting and redirect all routes to `index.html`.

## What Was Changed

### 1. Created `.htaccess` File
- Rewrites all non-file/directory requests to `index.html`
- Preserves API routes and PHP files
- Adds GZIP compression and browser caching

### 2. Updated Build Process
- Modified `package.json` to copy `.htaccess` to `out` folder after build
- Added `scripts/post-build.js` to automate the copy process
- Added `trailingSlash: true` to `next.config.js` for better compatibility

## Deployment Steps

1. **Rebuild your project:**
   ```bash
   npm run build
   ```

2. **Verify `.htaccess` is in the `out` folder:**
   ```bash
   ls -la out/.htaccess
   ```

3. **Upload to GoDaddy:**
   - Delete all files in your `public_html` directory (or subdirectory)
   - Upload everything from the `out` folder including `.htaccess`
   - Make sure `.htaccess` is visible (enable "Show hidden files" in File Manager)

4. **Test:**
   - Visit `domain.com` - should work
   - Visit `domain.com/profile` - should work
   - Refresh on any route - should work

## Troubleshooting

### If routes still don't work:

1. **Check if `.htaccess` was uploaded:**
   - In cPanel File Manager, enable "Show Hidden Files"
   - Verify `.htaccess` exists in your web root

2. **Check Apache mod_rewrite is enabled:**
   - Contact GoDaddy support if needed (usually enabled by default)

3. **Check file permissions:**
   - `.htaccess` should be `644`

4. **Check error logs:**
   - In cPanel, go to Metrics → Errors
   - Look for specific error messages

### Alternative: Manual .htaccess Upload

If the automated copy doesn't work, manually copy `.htaccess` from your project root to the `out` folder before uploading to GoDaddy.

## How It Works

The `.htaccess` file tells Apache:
1. If the request is for an actual file or directory, serve it
2. If it's not a file/directory and not an API route, serve `index.html`
3. Next.js's client-side router takes over and displays the correct page

This is the standard solution for deploying SPAs (Single Page Applications) to Apache servers.
