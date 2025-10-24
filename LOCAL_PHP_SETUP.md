# Local PHP Development Setup

Since the forms use PHP (`sendmail.php`), you need to run a PHP server locally to test form submissions.

## Option 1: Using PHP Built-in Server (Recommended)

### Prerequisites
- PHP installed on your machine
- Check if you have PHP: `php -v`

### Steps

1. **Build your Next.js app**:
   ```bash
   npm run build
   ```

2. **Copy sendmail.php to the out folder**:
   ```bash
   cp public/sendmail.php out/sendmail.php
   ```

3. **Start PHP server in the out folder**:
   ```bash
   cd out
   php -S localhost:8000
   ```

4. **Open your browser**:
   ```
   http://localhost:8000
   ```

Now your forms will work with PHP locally!

---

## Option 2: Using XAMPP/MAMP/WAMP

### For Windows (XAMPP)
1. Install [XAMPP](https://www.apachefriends.org/)
2. Copy your `out/` folder to `C:\xampp\htdocs\homemine\`
3. Start Apache from XAMPP Control Panel
4. Visit: `http://localhost/homemine`

### For Mac (MAMP)
1. Install [MAMP](https://www.mamp.info/)
2. Copy your `out/` folder to `/Applications/MAMP/htdocs/homemine/`
3. Start MAMP servers
4. Visit: `http://localhost:8888/homemine`

---

## Quick Test Script

Create a file `test-local.sh`:

```bash
#!/bin/bash
echo "Building Next.js app..."
npm run build

echo "Copying sendmail.php..."
cp public/sendmail.php out/sendmail.php

echo "Starting PHP server on http://localhost:8000"
cd out && php -S localhost:8000
```

Make it executable and run:
```bash
chmod +x test-local.sh
./test-local.sh
```

---

## For Production (GoDaddy)

1. Build: `npm run build`
2. Upload `out/` folder contents to `public_html/`
3. Make sure `sendmail.php` is in the root
4. Forms will work automatically!

---

## Troubleshooting

### "PHP not found"
Install PHP:
- **Mac**: `brew install php`
- **Ubuntu**: `sudo apt install php`
- **Windows**: Download from [php.net](https://www.php.net/downloads)

### "405 Method Not Allowed"
Make sure you're accessing through the PHP server (port 8000), not the Next.js dev server (port 3000).

### Email not sending locally
The PHP `mail()` function may not work locally. Check `out/email_errors.log` for details. On GoDaddy, it will work fine.
