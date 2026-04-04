# 🎯 Getting Started - Read This First!

Welcome to your Om Shakthi Promoters website! 👋

**Start here to get up and running in 5 minutes.**

## ⚡ Quick Start (5 Minutes)

### 1️⃣ Prerequisites
Check if you have Node.js installed:
```bash
node --version
```

If it shows a version number, you're good. Otherwise, install from https://nodejs.org

### 2️⃣ Install Dependencies
Open terminal in this folder and run:
```bash
npm install
```

Wait for it to finish (2-3 minutes)

### 3️⃣ Start Development
```bash
npm run dev
```

Your website opens automatically at `http://localhost:5173` 🚀

## 📖 Documentation (Read in This Order)

### For First-Time Users
1. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Installation & setup
2. **[QUICK_START.md](QUICK_START.md)** - Quick reference checklist
3. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Overview of what you got

### For Customization
4. **[COMPONENT_REFERENCE.md](COMPONENT_REFERENCE.md)** - How to modify components
5. **[README.md](README.md)** - Full technical documentation

### For Deployment
6. **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - How to go live

## 🎨 What's Included

✅ **Home Page**
- Hero banner with animations
- Services showcase
- Company statistics
- Featured properties
- Construction timeline
- Testimonials
- Contact form

✅ **Properties Page**
- 8 sample properties
- Advanced filters (location, type, price)
- Property pagination
- WhatsApp integration

✅ **Components**
- Responsive navbar
- Property cards
- Service cards
- Testimonial cards
- Contact form
- Footer with links
- WhatsApp floating button

## 🚀 First Tasks

### Now (5-10 minutes)
```bash
npm install
npm run dev
```

### Today (15-30 minutes)
1. Update your phone number (search in code for "+919876543210")
2. Update your email (search for "info@omshakthipromoters.com")
3. Test navigation between pages
4. Try the filters on Properties page
5. Click the WhatsApp button

### This Week (1-2 hours)
1. Add your property images to `public/images/`
2. Update properties in `src/data/properties.js`
3. Change testimonials in `src/pages/Home.jsx`
4. Customize colors in `tailwind.config.js`
5. Update company details throughout

### Before Launch (1-2 hours)
1. Test all features thoroughly
2. Run `npm run build`
3. Deploy to hosting (Vercel or Netlify recommended)
4. Test on live domain

## 🔍 File Locations Reference

| Task | File Location |
|------|--------------|
| Update phone number | `src/components/Footer.jsx` |
| Update email | `src/components/ContactForm.jsx` |
| Add properties | `src/data/properties.js` |
| Change colors | `tailwind.config.js` |
| Update navigation | `src/components/Navbar.jsx` |
| Modify homepage | `src/pages/Home.jsx` |
| Customize properties page | `src/pages/Properties.jsx` |
| Add/edit testimonials | `src/pages/Home.jsx` |
| Update footer | `src/components/Footer.jsx` |

## 🌐 Quick Customization

### Add Your Phone Number

1. Open `src/components/Footer.jsx`
2. Find: `+919876543210`
3. Replace with your phone number

Do the same in:
- `src/components/ContactForm.jsx`
- `src/components/WhatsAppButton.jsx`

### Add Your Email

1. Open `src/components/ContactForm.jsx`
2. Find: `info@omshakthipromoters.com`
3. Replace with your email

Do the same in `src/components/Footer.jsx`

### Change Website Colors

1. Open `tailwind.config.js`
2. Edit these colors:
```javascript
colors: {
  'brand-dark': '#0B3D2E',   // Dark green - change this
  'brand-gold': '#D4AF37',   // Gold accent - change this
  'brand-light': '#F5F5F5',  // Light gray - change this
}
```
3. All components update automatically!

## 🆘 Having Issues?

### npm install fails
→ Install Node.js from https://nodejs.org

### Port 5173 already in use
→ Edit `vite.config.js` and change the port number

### Can't find a file
→ Use Ctrl+P in VS Code to search for filename

### Website looks broken
→ Check browser console (F12) for error messages

### Animations not working
→ Check if Framer Motion is installed: `npm install framer-motion`

## 📞 Support

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion

## ✅ Verification Checklist

After `npm run dev`, verify:
- [ ] Home page loads
- [ ] Navigation menu works
- [ ] Properties page loads
- [ ] Filters work
- [ ] WhatsApp button appears
- [ ] Animations are smooth
- [ ] Mobile menu works (shrink browser window)
- [ ] No console errors (F12 → Console)

## 🎯 Next Steps

```bash
# 1. Install dependencies
npm install

# 2. Start development
npm run dev

# 3. Make changes in code editor
# 4. Changes auto-reload in browser
# 5. When done:
npm run build

# 6. Deploy the dist folder
```

## 🎓 Learn More

- Complete setup → [SETUP_GUIDE.md](SETUP_GUIDE.md)
- Component details → [COMPONENT_REFERENCE.md](COMPONENT_REFERENCE.md)
- How to deploy → [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- Full docs → [README.md](README.md)

---

## 🚀 You're Ready!

Your website is fully built and ready to customize. Everything is clean, organized, and well-documented.

**Start with**: `npm install && npm run dev`

Then read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions.

---

**Happy coding! 🎉**

*Questions? Check the relevant guide above or read the full documentation in README.md*
