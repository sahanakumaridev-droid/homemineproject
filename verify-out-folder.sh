#!/bin/bash

echo "🔍 Verifying Out Folder Contents"
echo "=================================="
echo ""

# Check if out folder exists
if [ ! -d "out" ]; then
    echo "❌ ERROR: out/ folder not found!"
    echo "   Run: npm run build"
    exit 1
fi

echo "✅ out/ folder exists"
echo ""

# Critical files check
echo "📋 Critical Files:"
echo "-------------------"

files=(
    "out/index.html:Homepage"
    "out/sendmail.php:Email handler"
    "out/diagnose.php:Diagnostic tool"
    "out/PHPMailer/src/PHPMailer.php:PHPMailer library"
    "out/PHPMailer/src/SMTP.php:SMTP library"
    "out/PHPMailer/src/Exception.php:Exception handler"
    "out/_next/static:JavaScript/CSS"
    "out/images:Images folder"
    "out/favicon.svg:Favicon"
)

for item in "${files[@]}"; do
    IFS=':' read -r file desc <<< "$item"
    if [ -e "$file" ]; then
        size=$(du -sh "$file" 2>/dev/null | cut -f1)
        echo "   ✅ $desc ($size)"
    else
        echo "   ❌ MISSING: $desc"
    fi
done

echo ""
echo "📄 Page Folders:"
echo "-------------------"

pages=(
    "out/get-started:Get Started page"
    "out/lead-form:Lead Form page"
    "out/sell:Seller page"
    "out/privacy:Privacy Policy"
    "out/terms:Terms of Service"
    "out/thank-you:Thank You page"
)

for item in "${pages[@]}"; do
    IFS=':' read -r folder desc <<< "$item"
    if [ -d "$folder" ]; then
        echo "   ✅ $desc"
    else
        echo "   ❌ MISSING: $desc"
    fi
done

echo ""
echo "📊 Folder Sizes:"
echo "-------------------"
echo "   Total: $(du -sh out/ | cut -f1)"
echo "   _next: $(du -sh out/_next/ 2>/dev/null | cut -f1)"
echo "   images: $(du -sh out/images/ 2>/dev/null | cut -f1)"
echo "   PHPMailer: $(du -sh out/PHPMailer/ 2>/dev/null | cut -f1)"

echo ""
echo "🔧 Email Configuration:"
echo "-------------------"

if [ -f "out/sendmail.php" ]; then
    if grep -q "localhost" "out/sendmail.php" && grep -q "Port: 25" "out/sendmail.php"; then
        echo "   ✅ Configured for localhost:25 (GoDaddy)"
    else
        echo "   ⚠️  Configuration may need review"
    fi
    
    size=$(wc -c < "out/sendmail.php")
    echo "   ✅ sendmail.php size: $size bytes"
else
    echo "   ❌ sendmail.php not found!"
fi

echo ""
echo "📦 File Count:"
echo "-------------------"
total_files=$(find out -type f | wc -l | tr -d ' ')
total_dirs=$(find out -type d | wc -l | tr -d ' ')
echo "   Files: $total_files"
echo "   Folders: $total_dirs"

echo ""
echo "✅ VERIFICATION COMPLETE"
echo "=================================="
echo ""
echo "🚀 Ready to Deploy:"
echo "   1. Upload entire 'out/' folder to GoDaddy public_html"
echo "   2. Set permissions: 644 for PHP files, 755 for folders"
echo "   3. Test at: https://homemine.com"
echo ""
