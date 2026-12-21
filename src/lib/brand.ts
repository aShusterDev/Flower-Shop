export type DeliveryZoneId = "mahogany" | "south-central" | "north";

export type DeliveryZone = {
  id: DeliveryZoneId;
  label: string;
  areas: string;
  fee: number;
  freeThreshold: number;
};

export type SizeTierId = "standard" | "deluxe" | "grand";

export type SizeTier = {
  id: SizeTierId;
  label: string;
  delta: number;
  note: string;
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "mahogany",
    label: "Mahogany & Deep SE",
    areas: "Mahogany, Auburn Bay, Seton, Cranston, McKenzie Towne, Copperfield, Legacy, Walden",
    fee: 10,
    freeThreshold: 100,
  },
  {
    id: "south-central",
    label: "South & Central Calgary",
    areas: "SE & SW Calgary, Downtown, Beltline, Inglewood, Mission, Marda Loop, Lake Bonavista",
    fee: 15,
    freeThreshold: 125,
  },
  {
    id: "north",
    label: "North Calgary (NW & NE)",
    areas: "NW & NE Calgary — Kensington North, Varsity, Tuscany, Royal Oak, Bridgeland, Coventry, Skyview",
    fee: 22,
    freeThreshold: 150,
  },
];

export const SIZE_TIERS: SizeTier[] = [
  {
    id: "standard",
    label: "Standard",
    delta: 0,
    note: "Signature studio proportion as photographed",
  },
  {
    id: "deluxe",
    label: "Deluxe",
    delta: 30,
    note: "Fuller silhouette with extra focal blooms",
  },
  {
    id: "grand",
    label: "Grand",
    delta: 65,
    note: "Statement volume with abundant premium stems",
  },
];

export const BRAND = {
  name: "Nord & Petal",
  tagline: "Botanical Studio · Calgary",
  founder: "Nadya",
  subtitle: "Handcrafted Floral Design by Nadya",
  city: "Calgary, Alberta, Canada",
  neighborhood: "Mahogany, SE Calgary",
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

  // Pricing & Tax Rules (CRA Small Supplier: 0% GST until >$30k sales; flip to 0.05 once GST-registered)
  commerce: {
    currency: "CAD",
    gstRate: 0,
    startingDeliveryFee: 10,
    freeMahoganyThreshold: 100,
  },
} as const;

export function getDeliveryZone(id: DeliveryZoneId): DeliveryZone {
  return DELIVERY_ZONES.find((z) => z.id === id) || DELIVERY_ZONES[0];
}

export function getSizeTier(id: SizeTierId): SizeTier {
  return SIZE_TIERS.find((s) => s.id === id) || SIZE_TIERS[0];
}
