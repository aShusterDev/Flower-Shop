import { BRAND, DeliveryZoneId, getDeliveryZone, SizeTierId } from "./brand";
import { FulfillmentMode } from "./schedule";

export type CheckoutTotals = {
  subtotal: number;
  deliveryFee: number;
  gst: number;
  total: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDelivery: number;
  freeThreshold: number;
};

export type SquareCheckoutPayload = {
  fulfillment: {
    mode: FulfillmentMode;
    deliveryZone?: DeliveryZoneId;
    deliveryZoneLabel?: string;
    date: string;
    timeWindow: string;
    recipientName: string;
    recipientPhone: string;
    addressLine1?: string;
    unitOrBuzz?: string;
    city: string;
    postalCode?: string;
    deliveryNotes?: string;
  };
  sender: {
    name: string;
    email: string;
    phone: string;
  };
  enclosureCard: {
    message: string;
    signature: string;
  };
  lineItems: {
    productId: number;
    slug: string;
    name: string;
    size: SizeTierId;
    unitPriceCad: number;
    quantity: number;
  }[];
  totals: CheckoutTotals;
  /**
   * Populated once Square Web Payments SDK is connected:
   * const tokenResult = await card.tokenize();
   * sourceId = tokenResult.token;
   */
  squareSourceId?: string;
};

export const SQUARE_CONFIG = {
  applicationId: process.env.NEXT_PUBLIC_SQUARE_APP_ID || "",
  locationId: process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID || "",
  environment: (process.env.NEXT_PUBLIC_SQUARE_ENV || "sandbox") as "sandbox" | "production",
  isConfigured: Boolean(
    process.env.NEXT_PUBLIC_SQUARE_APP_ID && process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID
  ),
};

export function calculateCheckoutTotals(
  subtotal: number,
  mode: FulfillmentMode,
  zoneId: DeliveryZoneId = "mahogany"
): CheckoutTotals {
  const zone = getDeliveryZone(zoneId);
  const qualifiesForFreeDelivery =
    mode === "pickup" || subtotal >= zone.freeThreshold;
  const deliveryFee =
    mode === "pickup" || subtotal === 0 || qualifiesForFreeDelivery
      ? 0
      : zone.fee;
  const taxable = subtotal + deliveryFee;
  const gst =
    BRAND.commerce.gstRate > 0
      ? Math.round(taxable * BRAND.commerce.gstRate * 100) / 100
      : 0;
  const total = Math.round((taxable + gst) * 100) / 100;
  const amountToFreeDelivery = Math.max(0, zone.freeThreshold - subtotal);

  return {
    subtotal,
    deliveryFee,
    gst,
    total,
    qualifiesForFreeDelivery,
    amountToFreeDelivery,
    freeThreshold: zone.freeThreshold,
  };
}
