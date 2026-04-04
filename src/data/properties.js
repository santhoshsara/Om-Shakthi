export const properties = [
  {
    id: 1,
    title: "Emerald Gardens",
    type: "Plot",
    location: "OMR, Chennai",
    price: "₹2.45 Cr",
    priceSort: 245,
    area: "3,200 sq.ft",
    bedrooms: 4,
    features: ["RERA Approved", "Gated Community"],
    description: "Premium gated community villa plots in prime OMR location",
    image: "/images/property1.jpg",
    badge: "NEW LAUNCH",
    status: "Available"
  },
  {
    id: 2,
    title: "Skyloft Residencies",
    type: "Residential",
    location: "Adyar, Chennai",
    price: "₹4.10 Cr",
    priceSort: 410,
    area: "2,850 sq.ft",
    bedrooms: 3,
    features: ["Penthouse", "Smart Home"],
    description: "Ultra-modern residencies with state-of-the-art amenities",
    image: "/images/property2.jpg",
    badge: "READY TO OCCUPY",
    status: "Available"
  },
  {
    id: 3,
    title: "Azure Shore Estates",
    type: "Plot",
    location: "ECR, Chennai",
    price: "₹8.75 Cr",
    priceSort: 875,
    area: "5,400 sq.ft",
    bedrooms: 5,
    features: ["Sea Front", "Luxury"],
    description: "Exclusive beachfront premium properties with scenic views",
    image: "/images/property3.jpg",
    badge: "LIMITED EDITION",
    status: "Available"
  },
  {
    id: 4,
    title: "Heritage Oaks",
    type: "Villa",
    location: "Anna Nagar, Chennai",
    price: "₹3.25 Cr",
    priceSort: 325,
    area: "2,100 sq.ft",
    bedrooms: 3,
    features: ["Park Facing", "Spacer Plot"],
    description: "Spacious villas in the heart of established residential area",
    image: "/images/property4.jpg",
    badge: "EXCLUSIVE",
    status: "Available"
  },
  {
    id: 5,
    title: "The Zenith Plaza",
    type: "Commercial",
    location: "Shilparamam, OMR",
    price: "₹12.5 Cr",
    priceSort: 1250,
    area: "12,000 sq.ft",
    features: ["Retail/Office", "High Footfall"],
    description: "Prime commercial space in high-traffic commercial corridor",
    image: "/images/property5.jpg",
    badge: "COMMERCIAL",
    status: "Available"
  },
  {
    id: 6,
    title: "Golden Leaf Plots",
    type: "Plot",
    location: "Sriperumbudur, Chennai",
    price: "₹85 L",
    priceSort: 85,
    area: "2,400 sq.ft",
    features: ["DTCP Approved", "Investment Ready"],
    description: "Affordable plotted development near expressway access",
    image: "/images/property6.jpg",
    badge: "BEST VALUE",
    status: "Available"
  },
  {
    id: 7,
    title: "Sapphire Springs",
    type: "Residential",
    location: "Velachery, Chennai",
    price: "₹2.15 Cr",
    priceSort: 215,
    area: "1,850 sq.ft",
    bedrooms: 2,
    features: ["Apartment", "Swimming Pool"],
    description: "Luxury apartments with world-class amenities and modern design",
    image: "/images/property7.jpg",
    badge: "PRE-LAUNCH",
    status: "Available"
  },
  {
    id: 8,
    title: "Royal Botanica",
    type: "Plot",
    location: "Guduvanchery, Chennai",
    price: "₹1.50 Cr",
    priceSort: 150,
    area: "3,500 sq.ft",
    features: ["Layout Approved", "Ready Site"],
    description: "Open plots ready for construction in developing locality",
    image: "/images/property8.jpg",
    badge: "READY SITE",
    status: "Available"
  }
];

export const locations = [
  "All Locations",
  "OMR, Chennai",
  "ECR, Chennai",
  "Anna Nagar, Chennai",
  "Adyar, Chennai",
  "Velachery, Chennai",
  "Sriperumbudur, Chennai",
  "Guduvanchery, Chennai",
  "Shilparamam, OMR"
];

export const propertyTypes = [
  "All Types",
  "Plot",
  "Residential",
  "Villa",
  "Commercial",
  "Apartment"
];

export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Up to ₹1 Cr", min: 0, max: 100 },
  { label: "₹1 Cr - ₹3 Cr", min: 100, max: 300 },
  { label: "₹3 Cr - ₹5 Cr", min: 300, max: 500 },
  { label: "Above ₹5 Cr", min: 500, max: Infinity }
];
