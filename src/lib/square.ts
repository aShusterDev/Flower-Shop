import { BRAND } from "./brand";
import { FulfillmentMode } from "./schedule";

export type CheckoutTotals = {
  subtotal: number;
  deliveryFee: number;
  gst: number;
  total: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDelivery: number;
};

export type SquareCheckoutPayload = {
  fulfillment: {
    mode: FulfillmentMode;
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
  mode: FulfillmentMode
): CheckoutTotals {
  const qualifiesForFreeDelivery =
    mode === "pickup" || subtotal >= BRAND.commerce.freeDeliveryThreshold;
  const deliveryFee =
    mode === "pickup" || subtotal === 0 || qualifiesForFreeDelivery
      ? 0
      : BRAND.commerce.deliveryFee;
  const taxable = subtotal + deliveryFee;
  const gst = Math.round(taxable * BRAND.commerce.gstRate * 100) / 100;
  const total = Math.round((taxable + gst) * 100) / 100;
  const amountToFreeDelivery = Math.max(
    0,
    BRAND.commerce.freeDeliveryThreshold - subtotal
  );

  return {
    subtotal,
    deliveryFee,
    gst,
    total,
    qualifiesForFreeDelivery,
    amountToFreeDelivery,
  };
}
