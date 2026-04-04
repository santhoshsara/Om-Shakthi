# 📸 Images Directory

Place your property images in this folder. Reference them in `src/data/properties.js` like:

```javascript
image: "/images/property1.jpg"
```

## Recommended Image Specs

- **Format**: JPG/PNG (convert to WebP for better compression)
- **Size**: 1200x800px or similar aspect ratio
- **Optimization**: Compress before uploading (use tools like TinyPNG, ImageOptim)
- **File Size**: 200-300KB per image for web

## File Naming

Keep consistent naming:
```
property1.jpg
property2.jpg
...
property8.jpg
```

## Background Images

For gradient overlays (like in Hero section), the CSS handles it automatically with:
```javascript
backgroundImage: 'linear-gradient(135deg, #0B3D2E 0%, #1a5a45 100%)'
```

You can replace with actual images by updating:
- `src/components/Hero.jsx` - Hero background
- `src/components/PropertyCard.jsx` - Property card backgrounds
