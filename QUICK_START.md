# 🚀 Quick Start Checklist

Complete these steps to get your Om Shakthi Promoters website running:

## ✅ Before Running

- [ ] Node.js installed (https://nodejs.org)
- [ ] Project downloaded/cloned
- [ ] Terminal opened in project folder

## ✅ Installation

- [ ] Run: `npm install`
- [ ] Wait for dependencies to install (2-3 minutes)

## ✅ Development

- [ ] Run: `npm run dev`
- [ ] Site opens at `http://localhost:5173`
- [ ] Test navigation between Home and Properties
- [ ] Check mobile responsiveness (F12 → Device Toggle)

## ✅ Customization

### Update Company Details
- [ ] Phone number in `src/components/Footer.jsx`
- [ ] Email in `src/components/ContactForm.jsx`
- [ ] WhatsApp number in `src/components/WhatsAppButton.jsx`
- [ ] Address in `src/components/Footer.jsx`

### Add Properties
- [ ] Edit `src/data/properties.js`
- [ ] Add property objects to `properties` array
- [ ] Add property images to `public/images/`

### Customize Colors
- [ ] Edit `tailwind.config.js`
- [ ] Change `brand-dark`, `brand-gold`, `brand-light` values

## ✅ Testing

- [ ] All pages load correctly
- [ ] Filters work on Properties page
- [ ] Animations are smooth
- [ ] WhatsApp button works
- [ ] Contact form functions
- [ ] Mobile menu works on mobile

## ✅ Performance

- [ ] Check build size: `npm run build`
- [ ] Check for console errors (F12 → Console)
- [ ] Images are optimized
- [ ] No console warnings

## ✅ Deployment

- [ ] Run: `npm run build`
- [ ] Upload `dist/` folder to hosting
- [ ] Test on live domain
- [ ] Check mobile on live domain

## 📁 File Reference

| File | Purpose |
|------|---------|
| `src/pages/Home.jsx` | Home page content |
| `src/pages/Properties.jsx` | Properties listing page |
| `src/data/properties.js` | Static property data |
| `tailwind.config.js` | Color & design tokens |
| `src/components/*.jsx` | Reusable components |
| `package.json` | Dependencies & scripts |

## 🎯 Common Tasks

### Add a new property
1. Edit `src/data/properties.js`
2. Add object to `properties` array
3. Add image to `public/images/`
4. Refresh page

### Add a new page
1. Create file in `src/pages/`
2. Import in `src/App.jsx`
3. Add route in `<Routes>`
4. Add link in `src/components/Navbar.jsx`

### Change brand colors
1. Edit `tailwind.config.js`
2. Update `brand-dark`, `brand-gold`, `brand-light`
3. All components update automatically

### Update contact info
1. Search for the old value (e.g., phone number)
2. Replace in all files:
   - `src/components/Navbar.jsx`
   - `src/components/Footer.jsx`
   - `src/components/ContactForm.jsx`
   - `src/components/WhatsAppButton.jsx`

## ⚡ Performance Tips

- Use optimized images (< 300KB each)
- Compress images before adding
- Minimize large files
- Use WebP format for better compression
- Test on slow networks (DevTools → Network throttling)

## 🐛 Debugging

**Check console for errors**: F12 → Console tab
**Check network issues**: F12 → Network tab
**Check performance**: F12 → Performance tab
**Check responsive design**: F12 → Device Toggle (Ctrl+Shift+M)

## 📞 Support Resources

- React documentation: https://react.dev
- Vite documentation: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion

---

**You're all set! Start with:** `npm install && npm run dev` 🎉
