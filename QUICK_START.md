# Quick Start Guide

## 🚀 Your Website is Running!

**URL**: http://localhost:3000

## 📱 Test It Now

1. **Homepage**: http://localhost:3000
   - See hero section, services, testimonials
   
2. **Lead Form**: http://localhost:3000/lead-form
   - Try filling out the 8-step form
   
3. **Mobile View**: 
   - Resize browser to mobile width
   - Test hamburger menu

## 🎨 Quick Customization

### Change Company Name
**File**: `components/layout/Header.tsx`
```tsx
<Link href="/" className="text-2xl font-display font-bold text-primary-700">
  Your Company Name  {/* Change this */}
</Link>
```

### Change Colors
**File**: `tailwind.config.ts`
```typescript
primary: {
  500: '#YOUR_COLOR',  // Change this
}
```

### Update Contact Info
**File**: `components/layout/Footer.tsx`
```tsx
<li>Email: your@email.com</li>
<li>Phone: (555) 123-4567</li>
```

## 📝 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

## 🔧 Quick Fixes

### Server not starting?
```bash
npm install
npm run dev
```

### Port 3000 already in use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Changes not showing?
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Clear browser cache
- Restart dev server

## 📚 Full Documentation

- **README.md** - Complete project overview
- **FEATURES.md** - All implemented features
- **CUSTOMIZATION.md** - Detailed customization guide
- **DEPLOYMENT.md** - How to deploy
- **TESTING.md** - Testing checklist

## 🎯 Next Steps

1. ✅ Website is running - DONE!
2. 📝 Customize company info
3. 🎨 Add your branding/colors
4. 📸 Add real images
5. 🚀 Deploy to production

## 💡 Tips

- Form data is saved automatically (localStorage)
- Chat widget appears after 15 seconds
- All pages are mobile-responsive
- Form has real-time validation

## 🆘 Need Help?

Check the documentation files or:
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com/docs

---

**Status**: ✅ READY TO USE

Enjoy your new website! 🎉
