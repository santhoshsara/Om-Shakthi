# 📖 Component Reference Guide

Quick reference for all components and how to use/modify them.

## 🧩 Components

### Navbar.jsx
**Purpose**: Fixed header with navigation

**Props**: None (uses React Router internally)

**Features**:
- Sticky positioning
- Scroll detection (background becomes solid after 50px scroll)
- Mobile hamburger menu
- Active link highlighting
- Links to Home, Properties, Services, About

**Customize**:
- Change logo text in `<Link to="/"><h1>Om Shakthi</h1></Link>`
- Edit navigation links
- Adjust scroll threshold in `useEffect`
- Change colors in classes

**Example modification - Add more links**:
```jsx
<Link to="/about" className="text-white hover:text-brand-gold">About</Link>
```

---

### Hero.jsx
**Purpose**: Large hero banner on home page

**Props**: None

**Features**:
- Full-height section
- Gradient background
- Animated text with stagger effect
- CTA buttons
- Scroll indicator with animation

**Customize**:
- Edit heading text: `Find Your Perfect Land & Build Your Dream Home`
- Change background gradient: `backgroundImage: 'linear-gradient(...)'`
- Modify CTA button links
- Adjust animation delays

**Example - Change heading**:
```jsx
<h1 className="text-5xl md:text-7xl font-bold">
  Your New Heading Here
</h1>
```

---

### ServiceCard.jsx
**Purpose**: Reusable card for displaying services

**Props**:
```javascript
{
  icon: IconComponent,        // From lucide-react
  title: "Service Title",
  description: "Description",
  delay: 0                    // Animation delay (optional)
}
```

**Usage**:
```jsx
<ServiceCard 
  icon={Building2}
  title="Premium Land Plots"
  description="Discover bespoke residences..."
  delay={0}
/>
```

**Customize**:
- Change icon from lucide-react
- Update title and description
- Modify card styling (colors, sizes)
- Adjust animation

---

### PropertyCard.jsx
**Purpose**: Display individual property listings

**Props**:
```javascript
{
  property: {
    id: 1,
    title: "Emerald Gardens",
    type: "Plot",
    location: "OMR, Chennai",
    price: "₹2.45 Cr",
    area: "3,200 sq.ft",
    bedrooms: 4,
    features: ["RERA Approved"],
    image: "/images/property1.jpg",
    badge: "NEW LAUNCH"
  },
  delay: 0
}
```

**Customize**:
- Change badge styling
- Update feature display
- Modify price format
- Add/remove property fields
- Change button text/action

---

### StatsSection.jsx
**Purpose**: Display company statistics

**Props**: None (hardcoded data)

**Stats shown**:
- 12+ Years of Excellence
- 500+ Projects Delivered
- 1000+ Happy Clients

**Customize**:
```javascript
const stats = [
  { number: '50+', label: 'New stat' },
  // ...
]
```

---

### Timeline.jsx
**Purpose**: Construction journey process steps

**Props**: None (hardcoded 4 steps)

**Steps**:
1. Plan
2. Design
3. Build
4. Deliver

**Customize**:
```javascript
const steps = [
  { 
    number: '01', 
    title: 'Step Title',
    description: 'Step description'
  },
  // ...
]
```

---

### TestimonialCard.jsx
**Purpose**: Display client testimonials

**Props**:
```javascript
{
  name: "Client Name",
  title: "Client Title",
  message: "Client message",
  rating: 5,              // 1-5 stars
  delay: 0
}
```

**Usage**:
```jsx
<TestimonialCard
  name="John Doe"
  title="Homeowner"
  message="Great service!"
  rating={5}
  delay={0}
/>
```

---

### ContactForm.jsx
**Purpose**: Contact form and contact info section

**Props**: None

**Features**:
- Contact information display
- Form with name, email, phone, message
- Form submission handler
- Two-column layout (responsive)

**Customize**:
- Update phone number in `<a href="tel:...">`
- Update email in `<a href="mailto:...">`
- Update address text
- Change form fields

**Form submission**:
Currently logs to console. To add backend:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  // Add API call here
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData)
  })
}
```

---

### Footer.jsx
**Purpose**: Website footer with links and info

**Props**: None

**Sections**:
- Company info & social links
- Navigation links
- Legal links
- Contact information
- Copyright notice

**Customize**:
- Update company description
- Add/remove social links:
```jsx
<a href="https://facebook.com/yourpage" className="...">
  <Facebook size={20} />
</a>
```
- Update contact info
- Change year in copyright

---

### WhatsAppButton.jsx
**Purpose**: Floating WhatsApp button

**Props**: None

**Features**:
- Fixed bottom-right position
- Hover scale animation
- Pulse effect
- Opens WhatsApp chat

**Customize**:
- Change phone number:
```jsx
href="https://wa.me/919876543210"  // Replace number
```
- Add text message parameter:
```jsx
href="https://wa.me/919876543210?text=Hello%20I%20need%20help"
```
- Change button color: `bg-green-500`
- Modify animation

---

## 📄 Pages

### Home.jsx
**Structure**:
- Hero
- Expertise Section (Services)
- Statistics
- Featured Properties (6 shown)
- Construction Journey
- Testimonials
- Contact Form

**Customize**:
- Add/remove sections
- Change number of featured properties
- Update testimonial data
- Modify layout

---

### Properties.jsx
**Features**:
- Filter bar (Location, Type, Price)
- Property grid with pagination
- CTA section at bottom

**State Management**:
```javascript
const [currentPage, setCurrentPage] = useState(1)
const [filters, setFilters] = useState({
  location: 'All Locations',
  type: 'All Types',
  priceRange: 0
})
```

**Customize**:
- Change items per page: `ITEMS_PER_PAGE = 6`
- Modify filter options
- Update CTA messaging
- Change pagination style

---

## 🎨 Styling

### Tailwind Classes Used

**Layout**:
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` - Responsive grid
- `max-w-7xl` - Container max width
- `px-4 md:px-8` - Responsive padding

**Spacing**:
- `py-16 md:py-24` - Responsive vertical padding
- `gap-8` - Grid gap

**Typography**:
- `text-4xl md:text-5xl` - Responsive heading size
- `font-bold` - Bold text
- `text-brand-dark` - Dark green color
- `text-brand-gold` - Gold accent

**Components**:
- `btn-primary` - Dark button
- `btn-outline` - Outlined button
- `btn-gold` - Gold button
- `card-shadow` - Card shadow effect

### Custom Components (in index.css)

```css
.btn-primary { /* Dark button with hover */ }
.btn-outline { /* Outlined button */ }
.btn-gold { /* Gold button */ }
.card-shadow { /* Hover shadow */ }
.gradient-overlay { /* Dark overlay */ }
```

---

## 🎬 Animations

All animations use Framer Motion with:
- `initial` - Starting state
- `animate` or `whileInView` - End state
- `transition` - Animation timing

**Common patterns**:
```jsx
// Fade in on scroll
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  Content
</motion.div>

// Hover scale
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Clickable element
</motion.div>

// Stagger children
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.2 }}
>
  Item
</motion.div>
```

---

## 🔄 Data Flow

```
properties.js (Static Data)
    ↓
Properties.jsx (Filter & Display)
    ↓
PropertyCard.jsx (Render Each Card)

Home.jsx (Featured Properties)
    ↓
properties.slice(0, 6) (Get first 6)
    ↓
PropertyCard.jsx (Render Each Card)
```

To add more properties: Edit `src/data/properties.js`

---

## 🚀 Tips for Modifications

1. **Search & Replace** - Use Ctrl+H in VS Code
2. **Component Testing** - Test isolated components
3. **Console Logs** - Add `console.log()` for debugging
4. **DevTools** - Use React DevTools browser extension
5. **Lighthouse** - Check performance after changes

---

## 💡 Common Modifications

### Add a new property
Edit `src/data/properties.js`

### Update colors
Edit `tailwind.config.js`

### Add a button
Copy `<motion.button>` structure with `btn-primary` class

### Add a link
Use `<Link to="/path">` from React Router

### Add an icon
Import from lucide-react: `import { IconName } from 'lucide-react'`

### Add animation
Wrap with `<motion.div>` and add framer-motion props

---

**Happy coding! 🎉**
