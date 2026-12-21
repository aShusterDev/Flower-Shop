export const BRAND = {
  name: "Nord & Petal",
  tagline: "Botanical Studio · Calgary",
  founder: "Nadya",
  subtitle: "Handcrafted Floral Design by Nadya",
  city: "Calgary, Alberta, Canada",
  email: "hello@nordandpetal.ca",
  phone: "(403) 555-0194",
  instagram: "@nordandpetal",
  website: "nordandpetal.ca",

  // Palette — Option 04: Nordic Conservatory + Botanical Sage Brand Mark
  colors: {
    chalk: "#FFFFFF",
    mist: "#F2F5F2",
    mistDeep: "#E5ECE6",
    border: "#D8E0D9",
    pine: "#192820",
    sage: "#5E6E64",
    sageDark: "#4B5A51",
    muted: "#5E6E64",
  },

  // Studio Open Hours (strictly enforced in Pickup & Delivery checkout windows)
  hours: {
    weekdayLabel: "Mon – Sat: 9:00 AM – 6:00 PM",
    sundayLabel: "Sun: 10:00 AM – 4:00 PM",
    sameDayCutoffHour: 14, // 2:00 PM local time
  },

  // Pricing & Tax Rules (Alberta, Canada)
  commerce: {
    currency: "CAD",
    gstRate: 0.05,
    deliveryFee: 15,
    freeDeliveryThreshold: 100,
  },
} as const;
