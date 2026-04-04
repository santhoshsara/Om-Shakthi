# 🚀 Deployment Guide - Om Shakthi Promoters

This guide explains how to deploy your website for free or on paid platforms.

## 🎯 Free Hosting Options

### 1. **Vercel** (Recommended for React/Vite)

Fastest and easiest deployment for Vite projects.

**Steps:**
1. Go to https://vercel.com/signup
2. Sign up with GitHub
3. Click "New Project"
4. Select your repository
5. Click Deploy
6. Done! Your site is live

**Pros:**
- Free tier generous
- Automatic deployments on git push
- Fast servers
- Perfect for Vite

**Custom Domain:**
- Add domain in Project Settings
- Update DNS records (takes 24-48 hours)

---

### 2. **Netlify**

Great alternative to Vercel.

**Steps:**
1. Go to https://app.netlify.com/
2. Click "New site from Git"
3. Connect GitHub
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy

**Pros:**
- Easy setup
- Form handling available
- Free tier good

---

### 3. **GitHub Pages**

Free but requires subdomain `username.github.io`

**Steps:**
1. Update `vite.config.js`:
```javascript
export default {
  base: '/Om-Shakthi-1/',  // Your repo name
  // ... rest of config
}
```

2. Edit `package.json`:
```json
"scripts": {
  "deploy": "npm run build && git add dist -f && git commit -m 'Deploy' && git push origin `git subtree split --prefix dist main`:gh-pages --force"
}
```

3. Run `npm run deploy`

---

## 💰 Paid Hosting Options

### **Managed Hosting**

- **Bluehost**: $2.99-12.99/month
- **Hostinger**: $2.99-7.99/month
- Recommended for beginners

### **Cloud Platforms**

- **AWS**: ~$1-5/month (for static sites)
- **Google Cloud**: Similar pricing
- **DigitalOcean**: $4-20/month

---

## 📋 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] No console errors
- [ ] All images are optimized
- [ ] Phone number is current
- [ ] Email is updated
- [ ] Contact form works
- [ ] WhatsApp number is correct
- [ ] Animations smooth on production
- [ ] Responsive on mobile (test on real device)
- [ ] Load time acceptable (DevTools → Network)

---

## 🔧 Production Build

```bash
npm run build
```

Creates optimized `dist/` folder:
- Minified files
- Tree-shaken unused code
- Optimized assets
- Ready for production

View before deploying:
```bash
npm run preview
```

---

## ✅ Post-Deployment

1. **Test live site**
   - Check all pages load
   - Test all filters
   - Click all buttons
   - Test on mobile

2. **Monitor performance**
   - Check load time (should be < 2s)
   - Check Lighthouse score
   - Monitor uptime

3. **Set up redirects** (optional)
   - http → https
   - www → non-www (or vice versa)

4. **Enable SSL/TLS** (free on Vercel/Netlify)

---

## 📊 Performance Optimization

Before deploying, optimize:

```bash
# Check bundle size
npm run build

# Output shows size of dist folder
```

**For better performance:**
1. Compress images (TinyPNG.com)
2. Convert to WebP format
3. Lazy load images (future enhancement)
4. Enable GZIP compression

---

## 🌍 Global CDN

Vercel and Netlify automatically use global CDNs for fast loading worldwide.

Serves your site from nearest server to user = faster loading! 🚀

---

## 🔐 Environment Variables

For sensitive data, use `.env` files:

1. Create `.env.local` (not committed to git)
2. Add variables:
```
VITE_API_KEY=your_key_here
```
3. Use in code:
```javascript
const key = import.meta.env.VITE_API_KEY
```

---

## 📞 Troubleshooting

### Site shows old version after deployment
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Deployment may take 1-2 minutes

### Images not loading
- Check image paths start with `/`
- Verify images in `public/images/`
- Check console for 404 errors

### Animations slow
- Check network throttling in DevTools
- Disable "Reduce Motion" in OS settings
- Consider reducing animation complexity

### Form not working
- Contact form is display-only demo
- For real forms, use:
  - Netlify forms
  - Formspree.io
  - Google Forms

---

## 🎯 Next Steps After Deployment

1. **Set up analytics** (optional)
   - Google Analytics
   - Vercel Analytics

2. **Set up email notifications**
   - Contact form submissions (if integrated)

3. **Set up backups**
   - GitHub as backup
   - Regular code commits

4. **Monitor**
   - Check site regularly
   - Update content as needed

---

## 📚 Resources

- Vercel docs: https://vercel.com/docs
- Netlify docs: https://docs.netlify.com
- Vite deployment: https://vitejs.dev/guide/static-deploy

---

**Your site is ready to go live! 🎉**
