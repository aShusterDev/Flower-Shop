"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import {
  BRAND,
  DELIVERY_ZONES,
  DeliveryZoneId,
  getDeliveryZone,
  getSizeTier,
} from "@/lib/brand";
import { FulfillmentMode, getAvailableSchedule } from "@/lib/schedule";
import {
  calculateCheckoutTotals,
  SQUARE_CONFIG,
  SquareCheckoutPayload,
} from "@/lib/square";

export default function CartCheckoutPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } =
    useCart();

  // Fulfillment state (strictly limited to open hours + Calgary zones from Mahogany)
  const [mode, setMode] = useState<FulfillmentMode>("delivery");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneId>("mahogany");
  const schedule = useMemo(() => getAvailableSchedule(mode, 10), [mode]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedWindow, setSelectedWindow] = useState<string>("");

  const activeDay = useMemo(() => {
    const found = schedule.find((d) => d.isoDate === selectedDate);
    return found || schedule[0];
  }, [schedule, selectedDate]);

  const activeWindow = useMemo(() => {
    if (!activeDay) return "";
    const exists = activeDay.windows.some((w) => w.label === selectedWindow);
    return exists ? selectedWindow : activeDay.windows[0]?.label || "";
  }, [activeDay, selectedWindow]);

  // Form fields
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [unitOrBuzz, setUnitOrBuzz] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");

  const [cardMessage, setCardMessage] = useState("");
  const [cardSignature, setCardSignature] = useState("");

  const [previewOrder, setPreviewOrder] = useState<SquareCheckoutPayload | null>(null);
  const [validationError, setValidationError] = useState("");

  const activeZone = getDeliveryZone(deliveryZone);
  const totals = calculateCheckoutTotals(totalPrice, mode, deliveryZone);

  const handleModeChange = (nextMode: FulfillmentMode) => {
    setMode(nextMode);
    setSelectedDate("");
    setSelectedWindow("");
    setValidationError("");
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!senderName.trim() || !senderEmail.trim()) {
      setValidationError("Please enter your name and email for order confirmation.");
      return;
    }
    if (mode === "delivery" && (!recipientName.trim() || !addressLine1.trim())) {
      setValidationError("Please enter the recipient's name and Calgary delivery address.");
      return;
    }

    const payload: SquareCheckoutPayload = {
      fulfillment: {
        mode,
        deliveryZone: mode === "delivery" ? deliveryZone : undefined,
        deliveryZoneLabel: mode === "delivery" ? activeZone.label : undefined,
        date: activeDay?.isoDate || "",
        timeWindow: activeWindow,
        recipientName: mode === "pickup" ? recipientName || senderName : recipientName,
        recipientPhone: recipientPhone || senderPhone,
        addressLine1: mode === "delivery" ? addressLine1 : undefined,
        unitOrBuzz: mode === "delivery" ? unitOrBuzz : undefined,
        city: "Calgary, AB",
        postalCode: mode === "delivery" ? postalCode : undefined,
        deliveryNotes: deliveryNotes || undefined,
      },
      sender: {
        name: senderName,
        email: senderEmail,
        phone: senderPhone,
      },
      enclosureCard: {
        message: cardMessage,
        signature: cardSignature,
      },
      lineItems: items.map((i) => ({
        productId: i.product.id,
        slug: i.product.slug,
        name: i.product.name,
        size: i.size,
        unitPriceCad: i.unitPrice,
        quantity: i.quantity,
      })),
      totals,
    };

    setPreviewOrder(payload);
  };

  // Order Preview Confirmation Screen (pre-Square live mode)
  if (previewOrder) {
    return (
      <div className="max-w-3xl mx-auto px-5 lg:px-10 py-16">
        <div className="border border-hairline bg-chalk p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between border-b border-hairline pb-5">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-sage">
                Square Checkout Ready · Local Preview
              </p>
              <h1 className="font-display text-2xl sm:text-3xl text-pine mt-1">
                Order Draft Validated
              </h1>
            </div>
            <span className="px-3 py-1.5 bg-mist text-pine border border-hairline text-[10px] tracking-[0.18em] uppercase">
              No Card Charged
            </span>
          </div>

          <p className="text-[13px] text-sage leading-relaxed">
            Your order details and open-hours{" "}
            <strong className="text-pine">
              {previewOrder.fulfillment.mode === "delivery"
                ? `Calgary Delivery (${previewOrder.fulfillment.deliveryZoneLabel})`
                : "Mahogany Studio Pickup"}
            </strong>{" "}
            window are structured and ready to pass straight into Square&apos;s Payments
            API once your Square Application ID &amp; Location ID are connected.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-mist/60 border border-hairline p-5 text-[12px]">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-sage mb-1">
                Fulfillment Window
              </p>
              <p className="text-pine font-medium">
                {previewOrder.fulfillment.mode === "delivery"
                  ? previewOrder.fulfillment.deliveryZoneLabel
                  : "Complimentary Mahogany Pickup"}
              </p>
              <p className="text-sage mt-0.5">
                {previewOrder.fulfillment.date} · {previewOrder.fulfillment.timeWindow}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-sage mb-1">
                Order Total (CAD)
              </p>
              <p className="text-pine font-medium text-base">
                ${previewOrder.totals.total.toFixed(2)} CAD
              </p>
              <p className="text-sage mt-0.5">
                {BRAND.commerce.gstRate > 0
                  ? `Includes $${previewOrder.totals.gst.toFixed(2)} AB GST`
                  : "No GST applied (CRA Small Supplier)"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setPreviewOrder(null)}
              className="px-6 py-3 border border-hairline text-pine text-[11px] tracking-[0.2em] uppercase hover:bg-mist cursor-pointer"
            >
              ← Edit Order Details
            </button>
            <button
              onClick={() => {
                clearCart();
                setPreviewOrder(null);
              }}
              className="px-6 py-3 bg-pine text-chalk text-[11px] tracking-[0.2em] uppercase hover:bg-pine-hover cursor-pointer"
            >
              Clear Bag &amp; Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart State
  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-24 text-center">
        <div className="max-w-lg mx-auto border border-hairline bg-mist/40 p-12">
          <p className="text-[10px] tracking-[0.28em] uppercase text-sage mb-3">
            Shopping Bag
          </p>
          <h1 className="font-display text-2xl sm:text-3xl text-pine mb-3">
            Your Bag is Empty
          </h1>
          <p className="text-[13px] text-sage mb-8 leading-relaxed">
            Explore our handcrafted seasonal arrangements, bouquets, and orchid pieces for
            Calgary delivery or Mahogany studio pickup.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3.5 bg-pine text-chalk text-[11px] tracking-[0.22em] uppercase hover:bg-pine-hover transition-colors"
          >
            Browse Arrangements
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-10 lg:py-14">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-hairline">
        <div>
          <p className="text-[10px] tracking-[0.28em] uppercase text-sage mb-2">
            Bag &amp; Checkout · Calgary Only
          </p>
          <h1 className="font-display text-3xl text-pine font-normal tracking-tight">
            Review &amp; Schedule Your Order
          </h1>
        </div>
        <div className="text-[11px] tracking-[0.15em] uppercase px-4 py-2 border border-hairline bg-mist text-pine">
          {totals.qualifiesForFreeDelivery
            ? mode === "pickup"
              ? "Complimentary Mahogany Studio Pickup"
              : `Free ${activeZone.label} Delivery Unlocked ($${activeZone.freeThreshold}+)`
            : `Add $${totals.amountToFreeDelivery.toFixed(0)} more for Free Delivery in ${activeZone.label}`}
        </div>
      </div>

      <form
        onSubmit={handleSubmitOrder}
        className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-chalk"
      >
        {/* LEFT 7 COLUMNS — Delivery / Pickup, Calgary Zones, Gift Card, Sender, Square Payment Slot */}
        <div className="lg:col-span-7 divide-y divide-hairline lg:border-r border-hairline">
          {/* STEP 1: Delivery or Studio Pickup (Strictly Open Hours) */}
          <section className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[11px] tracking-[0.22em] uppercase text-pine font-medium">
                01 / Calgary Delivery or Mahogany Pickup
              </h2>
              <span className="text-[11px] text-sage">
                Open Hours: {BRAND.hours.weekdayLabel} · {BRAND.hours.sundayLabel}
              </span>
            </div>

            {/* Fulfillment Mode Toggle */}
            <div className="grid grid-cols-2 border border-hairline">
              <button
                type="button"
                onClick={() => handleModeChange("delivery")}
                className={`py-3.5 px-4 text-[11px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                  mode === "delivery"
                    ? "bg-pine text-chalk"
                    : "bg-chalk text-sage hover:bg-mist hover:text-pine"
                }`}
              >
                Calgary Delivery (From $10)
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("pickup")}
                className={`py-3.5 px-4 text-[11px] tracking-[0.18em] uppercase border-l border-hairline transition-colors cursor-pointer ${
                  mode === "pickup"
                    ? "bg-pine text-chalk"
                    : "bg-chalk text-sage hover:bg-mist hover:text-pine"
                }`}
              >
                Mahogany Pickup (Free)
              </button>
            </div>

            {/* Calgary Delivery Zone Selector (Mahogany -> South/Central -> North NW/NE) */}
            {mode === "delivery" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-sage">
                    Select Calgary Delivery Area (Dispatched from Mahogany SE)
                  </label>
                  <span className="text-[10.5px] text-sage">Calgary city limits only</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {DELIVERY_ZONES.map((zone) => {
                    const selected = deliveryZone === zone.id;
                    const freeNow = totalPrice >= zone.freeThreshold;
                    return (
                      <button
                        type="button"
                        key={zone.id}
                        onClick={() => setDeliveryZone(zone.id)}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          selected
                            ? "bg-mist border-pine"
                            : "bg-chalk border-hairline hover:bg-mist/40"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-medium text-pine tracking-wide">
                            {zone.label}
                          </span>
                          <span className="text-[12px] font-medium text-pine tabular-nums">
                            {freeNow ? "Free" : `$${zone.fee}.00`}
                            <span className="text-[10px] font-normal text-sage ml-1.5">
                              (Free ${zone.freeThreshold}+)
                            </span>
                          </span>
                        </div>
                        <p className="text-[11px] text-sage mt-1 leading-snug">
                          {zone.areas}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Date Picker Pills */}
            <div className="space-y-2.5">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-sage">
                Select {mode === "delivery" ? "Delivery" : "Pickup"} Date
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {schedule.slice(0, 8).map((day) => {
                  const selected = activeDay?.isoDate === day.isoDate;
                  return (
                    <button
                      type="button"
                      key={day.isoDate}
                      onClick={() => setSelectedDate(day.isoDate)}
                      className={`p-2.5 text-left border transition-colors cursor-pointer ${
                        selected
                          ? "bg-pine text-chalk border-pine"
                          : "bg-chalk text-pine border-hairline hover:bg-mist"
                      }`}
                    >
                      <div className="text-[11px] font-medium">{day.shortLabel}</div>
                      <div
                        className={`text-[9.5px] mt-0.5 ${
                          selected ? "text-white/75" : "text-sage"
                        }`}
                      >
                        {day.isSunday ? "10am–4pm" : "9am–6pm"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open-Hours Time Window Pills */}
            {activeDay && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-sage">
                    Select Open-Hours {mode === "delivery" ? "Delivery" : "Pickup"} Window
                  </label>
                  <span className="text-[10.5px] text-sage">{activeDay.openHoursLabel}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeDay.windows.map((win) => {
                    const selected = activeWindow === win.label;
                    return (
                      <button
                        type="button"
                        key={win.id}
                        onClick={() => setSelectedWindow(win.label)}
                        className={`py-2.5 px-4 text-[12px] border text-left transition-colors cursor-pointer ${
                          selected
                            ? "bg-sage text-chalk border-sage"
                            : "bg-chalk text-pine border-hairline hover:bg-mist"
                        }`}
                      >
                        {win.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Conditional Delivery Address vs. Studio Pickup Instructions */}
            {mode === "delivery" ? (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                      Recipient Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Recipient name"
                      className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                      Recipient Phone
                    </label>
                    <input
                      type="tel"
                      autoComplete="tel"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      placeholder="(403) 555-0100"
                      className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                    Calgary Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="street-address"
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="Street address in Calgary, AB"
                    className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                      Apt / Suite / Buzz Code
                    </label>
                    <input
                      type="text"
                      autoComplete="address-line2"
                      value={unitOrBuzz}
                      onChange={(e) => setUnitOrBuzz(e.target.value)}
                      placeholder="Optional"
                      className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      autoComplete="postal-code"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="T3M 0X1"
                      className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                    Delivery Instructions
                  </label>
                  <input
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Gate code, concierge, or safe drop-off instructions"
                    className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                  />
                </div>
              </div>
            ) : (
              <div className="border border-hairline bg-mist p-5 space-y-2">
                <p className="text-[11px] tracking-[0.18em] uppercase text-pine font-medium">
                  Mahogany SE Studio Pickup (Free)
                </p>
                <p className="text-[12.5px] text-sage leading-relaxed">
                  Your arrangement will be freshly finished, hydration-wrapped, and ready
                  during your selected open-hours window in Mahogany, SE Calgary. Exact
                  pickup address and ready notification are emailed upon confirmation.
                </p>
              </div>
            )}
          </section>

          {/* STEP 2: Complimentary Enclosure Card */}
          <section className="p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] tracking-[0.22em] uppercase text-pine font-medium">
                02 / Handwritten Enclosure Card
              </h2>
              <span className="text-[11px] text-sage">Complimentary</span>
            </div>

            <textarea
              rows={3}
              value={cardMessage}
              onChange={(e) => setCardMessage(e.target.value)}
              placeholder="Write your personal message for the botanical enclosure card..."
              className="w-full border border-hairline px-3.5 py-3 text-[13px] text-pine focus:outline-none focus:border-pine"
            />
            <input
              type="text"
              value={cardSignature}
              onChange={(e) => setCardSignature(e.target.value)}
              placeholder="Card signature (e.g. With love, Alex)"
              className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
            />
          </section>

          {/* STEP 3: Your Contact Info */}
          <section className="p-6 sm:p-8 space-y-4">
            <h2 className="text-[11px] tracking-[0.22em] uppercase text-pine font-medium">
              03 / Your Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.18em] uppercase text-sage mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="(403) 555-0199"
                  className="w-full border border-hairline px-3.5 py-2.5 text-[13px] text-pine focus:outline-none focus:border-pine"
                />
              </div>
            </div>
          </section>

          {/* STEP 4: Square Payment Module (Plug-in Ready) */}
          <section className="p-6 sm:p-8 space-y-5 bg-mist/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[11px] tracking-[0.22em] uppercase text-pine font-medium">
                04 / Payment — Square Ready
              </h2>
              <span className="text-[10.5px] tracking-[0.12em] uppercase text-sage">
                {SQUARE_CONFIG.isConfigured
                  ? "Square Connected"
                  : "Awaiting Square API Keys"}
              </span>
            </div>

            {/* Express Wallet Buttons (Apple Pay / Google Pay via Square) */}
            <div className="grid grid-cols-2 gap-3">
              <div className="py-3 text-center text-[11px] tracking-[0.16em] uppercase bg-pine text-chalk opacity-85">
                Apple Pay · Square
              </div>
              <div className="py-3 text-center text-[11px] tracking-[0.16em] uppercase border border-hairline bg-chalk text-pine opacity-85">
                Google Pay · Square
              </div>
            </div>

            {/* Dedicated Square Web Payments SDK Mount Point */}
            <div
              id="square-card-container"
              className="border border-dashed border-sage/60 bg-chalk p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] tracking-[0.2em] uppercase text-pine font-medium">
                  Square Card Input Mount (#square-card-container)
                </span>
                <span className="text-[10px] tracking-[0.12em] uppercase text-sage">
                  Visa · Mastercard · Amex · Interac
                </span>
              </div>
              <div className="border border-hairline bg-mist/40 px-4 py-3 text-[12px] text-sage flex items-center justify-between">
                <span>Card number &nbsp; •••• •••• •••• ••••</span>
                <span>MM / YY &nbsp; CVV &nbsp; Postal</span>
              </div>
              <p className="text-[11px] text-sage leading-relaxed">
                Ready for Square Web Payments SDK: add{" "}
                <code className="text-pine bg-mist px-1 py-0.5">
                  NEXT_PUBLIC_SQUARE_APP_ID
                </code>{" "}
                and{" "}
                <code className="text-pine bg-mist px-1 py-0.5">
                  NEXT_PUBLIC_SQUARE_LOCATION_ID
                </code>{" "}
                to enable live card processing without changing this layout.
              </p>
            </div>

            {validationError && (
              <p className="text-[12px] text-red-700 bg-red-50 border border-red-200 px-4 py-2.5">
                {validationError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-pine text-chalk text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-pine-hover transition-colors cursor-pointer"
            >
              {SQUARE_CONFIG.isConfigured
                ? `Pay $${totals.total.toFixed(2)} CAD with Square`
                : `Preview Order — $${totals.total.toFixed(2)} CAD`}
            </button>
          </section>
        </div>

        {/* RIGHT 5 COLUMNS — Live Bag Items & CAD Order Ledger */}
        <aside className="lg:col-span-5 bg-mist/50 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-hairline">
              <h2 className="text-[11px] tracking-[0.22em] uppercase text-pine font-medium">
                Order Summary
              </h2>
              <span className="text-[12px] text-sage">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="divide-y divide-hairline">
              {items.map((item) => {
                const sizeLabel = getSizeTier(item.size).label;
                return (
                  <div key={item.key} className="flex gap-4 py-5">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="zoom-frame relative w-20 h-20 shrink-0 border border-hairline bg-chalk"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="80px"
                        className="zoom-img object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="text-[13px] font-medium text-pine hover:text-sage transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <span className="text-[13px] font-medium text-pine tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[11px] text-sage mt-0.5">
                        {!item.product.fixedSize && `${sizeLabel} · `}${item.unitPrice}.00 each
                      </p>

                      <div className="flex items-center gap-3 mt-3">
                        <div className="inline-flex items-center border border-hairline bg-chalk">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            className="px-2.5 py-1 text-[12px] text-sage hover:text-pine cursor-pointer"
                          >
                            &minus;
                          </button>
                          <span className="px-2.5 py-1 text-[12px] text-pine tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            className="px-2.5 py-1 text-[12px] text-sage hover:text-pine cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-[10px] tracking-[0.16em] uppercase text-sage hover:text-pine cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Totals Ledger */}
          <div className="border-t border-hairline pt-6 mt-6 space-y-2.5 text-[12.5px]">
            <div className="flex justify-between">
              <span className="text-sage">Subtotal</span>
              <span className="text-pine tabular-nums">${totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sage">
                {mode === "pickup" ? "Mahogany Pickup" : activeZone.label}
              </span>
              <span className="text-pine tabular-nums">
                {totals.deliveryFee === 0 ? "Free" : `$${totals.deliveryFee.toFixed(2)}`}
              </span>
            </div>
            {BRAND.commerce.gstRate > 0 && (
              <div className="flex justify-between">
                <span className="text-sage">
                  Alberta GST ({Math.round(BRAND.commerce.gstRate * 100)}%)
                </span>
                <span className="text-pine tabular-nums">${totals.gst.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between pt-4 mt-2 border-t border-hairline text-[15px] font-medium text-pine">
              <span className="text-[11px] tracking-[0.2em] uppercase self-center">
                Total (CAD)
              </span>
              <span className="tabular-nums">${totals.total.toFixed(2)}</span>
            </div>

            <div className="pt-4">
              <Link
                href="/shop"
                className="block w-full py-3 border border-hairline bg-chalk text-center text-[10.5px] tracking-[0.2em] uppercase text-pine hover:bg-mist transition-colors"
              >
                + Continue Shopping
              </Link>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
