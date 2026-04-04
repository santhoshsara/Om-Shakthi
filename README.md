# Om Shakthi Promoters - Premium Real Estate Website

A high-performance, modern real estate website built with React + Vite for Om Shakthi Promoters, specializing in premium lands, plots, and construction services in Chennai.

## 🚀 Features

- **Modern Tech Stack**: React 18 + Vite for lightning-fast development and production builds
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion for professional, performant animations
- **Easy Navigation**: React Router for seamless page transitions
- **Tailwind CSS**: Utility-first CSS for rapid UI development
- **Component-Based Architecture**: Reusable, maintainable components
- **Performance Optimized**: Code splitting, lazy loading, and optimized images
- **Static Data Structure**: Easy to extend with property listings
- **WhatsApp Integration**: Floating WhatsApp button for customer engagement

## 📋 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Sticky navigation with scroll effects
│   ├── Hero.jsx                # Hero section with CTA
│   ├── ServiceCard.jsx         # Service cards component
│   ├── PropertyCard.jsx        # Property listing card
│   ├── StatsSection.jsx        # Statistics display
│   ├── Timeline.jsx            # Construction journey timeline
│   ├── TestimonialCard.jsx    # Client testimonials
│   ├── ContactForm.jsx         # Contact form section
│   ├── Footer.jsx              # Footer with links
│   └── WhatsAppButton.jsx      # Floating WhatsApp button
├── pages/
│   ├── Home.jsx                # Home page with all sections
│   └── Properties.jsx          # Properties listing with filters
├── data/
│   └── properties.js           # Static property data
├── App.jsx                     # Main app with routing
├── main.jsx                    # Entry point
└── index.css                   # Global styles with Tailwind
```

## 🎨 Pages

### Home Page
- Sticky navbar that becomes opaque on scroll
- Hero section with engaging copy and CTA buttons
- Services showcase (Land Plots, Construction, Legal Assistance)
- Statistics section (Years of Excellence, Projects, Happy Clients)
- Featured properties grid
- Construction journey timeline
- Client testimonials
- Contact form
- Footer with social links

### Properties Page
- Advanced filtering (Location, Type, Price Range)
- Property grid with detailed cards
- Pagination system
- Advisor CTA section
- WhatsApp integration

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation Steps

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

The site will open at `http://localhost:5173`

3. **Build for production**
```bash
npm run build
```

4. **Preview production build**
```bash
npm run preview
```

## 📦 Dependencies

- **React** - UI library
- **React Router** - Client-side routing
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Hamburger menu on mobile
- Optimized layouts for all screen sizes

### Animations (Framer Motion)
- Fade-in effects on scroll
- Card hover scale (1.03)
- Smooth page transitions
- Button hover effects
- Navbar scroll transition with background

### Performance
- Code splitting with React Router
- Lazy loading of components
- Optimized images (placeholders provided)
- Minimal dependencies
- Fast build times with Vite

### UI/UX
- Premium color scheme:
  - Dark Green: #0B3D2E
  - Gold Accent: #D4AF37
  - Light Gray: #F5F5F5
- Smooth scrolling
- Active navbar highlighting
- Clean transitions

## 📱 WhatsApp Integration

The floating WhatsApp button includes:
- Fixed position at bottom-right
- Hover scale animation
- Pulse effect
- Opens WhatsApp chat on click
- Phone number: +91 98765 43210 (editable)

To customize:
```javascript
// In WhatsAppButton.jsx
href="https://wa.me/YOUR_PHONE_NUMBER"
```

## 📊 Adding Properties

Edit `src/data/properties.js`:

```javascript
export const properties = [
  {
    id: 1,
    title: "Property Name",
    type: "Plot | Residential | Villa | Commercial",
    location: "Location",
    price: "₹Price",
    priceSort: 100, // For sorting (in crores)
    area: "sq.ft",
    bedrooms: 3,
    features: ["Feature 1", "Feature 2"],
    description: "Description",
    image: "/images/property1.jpg",
    badge: "NEW LAUNCH",
    status: "Available"
  }
]
```

## 🎯 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'brand-dark': '#0B3D2E',
  'brand-gold': '#D4AF37',
  'brand-light': '#F5F5F5',
}
```

### Typography
Update Google Fonts link in `index.html`

### Contact Information
- Update phone number in multiple files
- Edit email address in Footer and ContactForm
- Update address details in Footer

### Social Media
Edit links in Footer component

## 🚀 Performance Tips

1. Use WebP images for better compression
2. Optimize images before uploading
3. Use React DevTools Profiler for performance analysis
4. Monitor bundle size with Vite's build analyzer

## 📝 License

All rights reserved - Om Shakthi Promoters

## 👨‍💻 Support

For support, contact:
- **Email**: info@omshakthipromoters.com
- **Phone**: +91 98765 43210
- **Location**: Chennai, Tamil Nadu, India

---

**Built with ❤️ for Premium Real Estate Excellence**