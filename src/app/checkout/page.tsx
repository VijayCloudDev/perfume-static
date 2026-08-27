"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  siteConfig,
  buildWhatsAppOrderMessage,
  getWhatsAppOrderUrl,
  CustomerShippingInfo,
  formatINR,
  INDIAN_STATES,
} from "@/config/site";
import {
  Lock,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  ArrowLeft,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Truck,
  QrCode,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  AlertCircle,
} from "lucide-react";

// Luxury Editable Field (renders as DIV to completely prevent any browser extension / password manager icon injection)
interface LuxuryFieldProps {
  id: string;
  value?: string;
  onChange: (id: string, value: string) => void;
  placeholder?: string;
  className?: string;
  prefix?: string;
  numericOnly?: boolean;
  maxLength?: number;
  hasError?: boolean;
}

const LuxuryField: React.FC<LuxuryFieldProps> = ({
  id,
  value = "",
  onChange,
  placeholder,
  className,
  prefix,
  numericOnly,
  maxLength,
  hasError = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const safeValue = value || "";

  useEffect(() => {
    if (ref.current && ref.current.innerText !== safeValue) {
      ref.current.innerText = safeValue;
    }
  }, [safeValue]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    let text = e.currentTarget.innerText;
    if (numericOnly) {
      text = text.replace(/[^0-9\s]/g, "");
    }
    if (maxLength && text.length > maxLength) {
      text = text.slice(0, maxLength);
    }
    onChange(id, text);
  };

  return (
    <div className="flex items-center">
      {prefix && (
        <span
          className={`inline-flex items-center px-3 py-2.5 text-xs bg-surface-container border-b ${
            hasError ? "border-amber-600" : "border-outline-variant"
          } text-on-surface font-medium select-none`}
        >
          {prefix}
        </span>
      )}
      <div
        ref={ref}
        contentEditable
        role="textbox"
        spellCheck={false}
        data-placeholder={placeholder}
        onInput={handleInput}
        className={`w-full bg-transparent border-b ${
          hasError
            ? "border-amber-600 focus:border-amber-700"
            : "border-outline-variant focus:border-primary"
        } py-2.5 px-0 text-sm text-on-surface focus:outline-none transition-colors relative min-h-[42px] flex items-center empty:before:content-[attr(data-placeholder)] empty:before:text-neutral-400 empty:before:pointer-events-none ${
          prefix ? "pl-3" : ""
        } ${className || ""}`}
      />
    </div>
  );
};

// Luxury Custom Select to prevent browser extension dropdown injection
interface LuxurySelectProps {
  id: string;
  value?: string;
  options: string[];
  onChange: (id: string, value: string) => void;
  hasError?: boolean;
}

const LuxurySelect: React.FC<LuxurySelectProps> = ({
  id,
  value = "",
  options,
  onChange,
  hasError = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const displayValue = value || options[0] || "";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-surface border-b ${
          hasError ? "border-amber-600" : "border-outline-variant"
        } py-2.5 px-0 text-sm text-on-surface flex justify-between items-center text-left focus:border-primary transition-colors uppercase font-medium`}
      >
        <span className="truncate">{displayValue}</span>
        <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto bg-surface border border-outline-variant/60 shadow-2xl divide-y divide-outline-variant/20 py-1">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(id, opt);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2.5 text-xs uppercase tracking-wider hover:bg-[#231e13] hover:text-[#eec775] transition-colors flex justify-between items-center ${
                displayValue === opt ? "bg-[#231e13] text-[#eec775] font-semibold" : "text-on-surface"
              }`}
            >
              <span>{opt}</span>
              {displayValue === opt && <Check className="w-3.5 h-3.5 text-[#eec775]" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    shippingCost,
    clearCart,
    updateQuantity,
    updateItemSize,
    removeItem,
  } = useCart();

  const [formData, setFormData] = useState<CustomerShippingInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "Maharashtra",
    postalCode: "",
    country: "India",
    notes: "",
    paymentMethod: "UPI (Google Pay / PhonePe / Paytm / QR)",
  });

  const [errors, setErrors] = useState<{ [key: string]: string | undefined }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (fieldId: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
    // Clear inline error immediately upon typing
    if (errors[fieldId]) {
      setErrors((prev) => ({ ...prev, [fieldId]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // 1. Phone validation (at least 10 digits)
    const cleanPhone = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile number is required for dispatch & delivery tracking";
    } else if (cleanPhone.length < 10) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }

    // 2. Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required for your invoice";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address (e.g. name@gmail.com)";
    }

    // 3. First Name
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = "Please enter at least 2 characters";
    }

    // 4. Address
    if (!formData.address.trim()) {
      newErrors.address = "Please enter your flat/house no., building name & street";
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Please provide complete street address details";
    }

    // 5. PIN Code (exactly 6 digits)
    const cleanPin = formData.postalCode.replace(/[^0-9]/g, "");
    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "6-digit Indian PIN code is required";
    } else if (cleanPin.length !== 6) {
      newErrors.postalCode = "PIN code must be exactly 6 digits (e.g. 400050)";
    }

    // 6. City
    if (!formData.city.trim()) {
      newErrors.city = "City / Town is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) {
      return;
    }

    const isValid = validateForm();
    if (!isValid) {
      // Scroll to the first field with an error
      const firstErrorField = document.querySelector("[contenteditable][class*='border-amber']");
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setIsSubmitting(true);

    const orderId = `SRD-${Math.floor(10000 + Math.random() * 90000)}`;
    const orderItems = items.map((i) => ({
      name: i.product.name,
      size: i.size,
      quantity: i.quantity,
      price: i.price,
    }));

    const message = buildWhatsAppOrderMessage(
      orderId,
      orderItems,
      formData,
      subtotal,
      shippingCost
    );
    const whatsappUrl = getWhatsAppOrderUrl(message);

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Set order completion state
    setCompletedOrder({
      orderId,
      message,
      whatsappUrl,
    });

    clearCart();
    setIsSubmitting(false);
  };

  const copyOrderDetails = () => {
    if (completedOrder) {
      navigator.clipboard.writeText(completedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Reusable Order Summary Items List Component
  const renderOrderSummaryItems = () => (
    <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 divide-y divide-outline-variant/20">
      {items.map((item) => (
        <div key={item.id} className="pt-4 first:pt-0 space-y-3">
          <div className="flex gap-4 items-start">
            {/* Visible High-Res Thumbnail with Quantity Badge */}
            <Link
              href={`/product/${item.product.slug}`}
              className="w-20 h-24 relative overflow-hidden shrink-0 border border-outline-variant/40 rounded-xs bg-[#e9e6e1] group block shadow-sm"
              title="View fragrance details"
            >
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                sizes="80px"
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-1 right-1 bg-[#121412] text-[#eec775] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#c5a368]/60 shadow-md z-10">
                {item.quantity}
              </span>
            </Link>

            {/* Details, Size Switcher, Quantity Stepper & Price */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <Link
                  href={`/product/${item.product.slug}`}
                  className="font-serif text-sm font-semibold text-on-surface hover:text-primary transition-colors truncate block"
                >
                  {item.product.name}
                </Link>
                <button
                  type="button"
                  onClick={() => removeItem(item.product.id, item.size)}
                  className="text-neutral-400 hover:text-primary p-1 transition-colors"
                  title="Remove fragrance from bag"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-on-surface-variant uppercase tracking-wider mb-2">
                {item.product.subtitle}
              </p>

              {/* In-Place Bottle Size Switcher */}
              <div className="flex items-center gap-2 mb-2.5">
                <span className="text-[10px] uppercase font-semibold text-neutral-500 tracking-wider">
                  Size:
                </span>
                <div className="inline-flex rounded-sm border border-outline-variant/60 p-0.5 bg-surface text-[10px] font-sans uppercase">
                  <button
                    type="button"
                    onClick={() => updateItemSize(item.product.id, item.size, "50ml")}
                    className={`px-2.5 py-0.5 rounded-xs transition-all font-medium ${
                      item.size === "50ml"
                        ? "bg-[#121412] text-[#eec775] font-bold shadow-xs border border-[#c5a368]/50"
                        : "text-neutral-600 hover:text-on-surface"
                    }`}
                  >
                    50ml
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItemSize(item.product.id, item.size, "100ml")}
                    className={`px-2.5 py-0.5 rounded-xs transition-all font-medium ${
                      item.size === "100ml"
                        ? "bg-[#121412] text-[#eec775] font-bold shadow-xs border border-[#c5a368]/50"
                        : "text-neutral-600 hover:text-on-surface"
                    }`}
                  >
                    100ml
                  </button>
                </div>
              </div>

              {/* Quantity Stepper & Price */}
              <div className="flex justify-between items-center">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center border border-outline-variant/60 bg-surface rounded-xs">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.size, -1)}
                    className="p-1.5 text-neutral-600 hover:text-primary transition-colors"
                    title="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2.5 text-xs font-semibold font-sans min-w-[20px] text-center text-on-surface">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product.id, item.size, 1)}
                    className="p-1.5 text-neutral-600 hover:text-primary transition-colors"
                    title="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Price */}
                <div className="text-right">
                  <span className="font-sans text-sm font-bold text-on-surface block">
                    {formatINR(item.price * item.quantity)}
                  </span>
                  {item.quantity > 1 && (
                    <span className="text-[10px] text-neutral-500 block">
                      ({formatINR(item.price)} each)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Reusable Cost Breakdown Component
  const renderCostBreakdown = () => (
    <div className="border-t border-outline-variant/30 pt-4 space-y-2 text-xs text-on-surface-variant font-sans">
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span className="text-on-surface font-medium">{formatINR(subtotal)}</span>
      </div>

      <div className="flex justify-between">
        <span>Pan-India Delivery</span>
        <span className="text-emerald-800 font-medium">Free (Complimentary Express)</span>
      </div>

      <div className="flex justify-between font-serif text-lg text-on-surface pt-3 border-t border-outline-variant/20">
        <span>Total Amount</span>
        <span className="font-sans font-semibold text-primary">{formatINR(subtotal)}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-on-background flex flex-col font-sans">
      {/* Checkout Focused High-Contrast Dark Royal Header */}
      <header className="bg-[#121412] border-b border-[#c5a368]/40 sticky top-0 w-full z-40 shadow-xl">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center h-20">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#f3f1ed] hover:text-[#eec775] transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Return to Boutique</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-3 absolute left-1/2 transform -translate-x-1/2 group"
          >
            <div className="relative w-10 h-10 shrink-0 drop-shadow-[0_0_12px_rgba(238,199,117,0.55)]">
              <Image src="/logo.png" alt="Sreedha" fill className="object-contain" />
            </div>
            <span className="font-serif text-2xl md:text-3xl tracking-[0.24em] uppercase font-bold text-[#eec775] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              SREEDHA
            </span>
          </Link>

          <div className="flex items-center gap-1.5 text-xs text-[#eec775] font-semibold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-[#eec775]" />
            <span className="hidden sm:inline">Secure Guest Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Checkout Area */}
      <main className="flex-grow py-10 md:py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Order Completion Screen */}
        {completedOrder ? (
          <div className="max-w-2xl mx-auto text-center bg-surface p-8 md:p-14 border border-outline-variant/40 shadow-sm space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase font-sans tracking-[0.2em] text-primary font-semibold">
                Order Sent via WhatsApp
              </span>
              <h1 className="font-serif text-3xl md:text-4xl text-on-surface">
                Dhanyavaad for Choosing Sreedha!
              </h1>
              <p className="text-sm text-on-surface-variant">
                Order Reference: <strong className="text-on-surface">{completedOrder.orderId}</strong>
              </p>
              <p className="text-xs text-emerald-800 font-medium">
                Our Sreedha Concierge will confirm your order and send UPI / Dispatch tracking details.
              </p>
            </div>

            <div className="bg-[#efeeeb] p-6 text-left text-xs font-mono whitespace-pre-line text-on-surface border border-outline-variant/30 max-h-60 overflow-y-auto">
              {completedOrder.message}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <a
                href={completedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-emerald-800 hover:bg-emerald-900 text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Re-open WhatsApp Order</span>
              </a>

              <button
                onClick={copyOrderDetails}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-6 border border-outline-variant hover:border-primary text-xs uppercase tracking-[0.18em] font-medium transition-colors bg-surface"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied Order Slip" : "Copy Order Details"}</span>
              </button>
            </div>

            <div className="pt-6 border-t border-outline-variant/20">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary hover:underline font-semibold"
              >
                <span>Return to Home & Fragrances</span>
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag Notice */
          <div className="max-w-md mx-auto text-center py-16 space-y-6">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant mx-auto">
              <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
            </div>
            <h2 className="font-serif text-2xl text-on-surface">Your Bag is Empty</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Please select a fragrance from our royal Indian collection before proceeding to checkout.
            </p>
            <Link
              href="/#collections"
              className="inline-block py-3.5 px-8 bg-primary text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-on-primary-fixed-variant transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          /* Checkout Grid */
          <div>
            <div className="text-center mb-10 md:mb-12">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block mb-1">
                Indian Native Guest Checkout
              </span>
              <h1 className="font-serif text-3xl md:text-4xl text-on-surface mb-2">
                Delivery & Contact Details
              </h1>
              <p className="font-sans text-xs text-on-surface-variant">
                No login required • Free Express Delivery across India • UPI / COD via WhatsApp
              </p>
            </div>

            <form
              onSubmit={handleCompleteOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
            >
              {/* Left Column on Desktop / Main Flow on Mobile (7 cols on desktop) */}
              <div className="lg:col-span-7 space-y-10">
                {/* 1. Contact Details */}
                <section>
                  <h2 className="font-serif text-xl text-on-surface mb-6 border-b border-outline-variant/40 pb-3 flex items-center justify-between">
                    <span>1. Contact Details</span>
                    <span className="text-xs font-sans text-on-surface-variant uppercase tracking-widest font-normal">
                      For dispatch & tracking SMS
                    </span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative sm:col-span-1">
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        WhatsApp / Mobile Number <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="phone"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        placeholder="e.g. 98765 43210"
                        prefix="+91"
                        numericOnly
                        hasError={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div className="relative sm:col-span-1">
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Email Address <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="email"
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="e.g. ananya@gmail.com"
                        hasError={!!errors.email}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 2. Delivery Address in India */}
                <section>
                  <h2 className="font-serif text-xl text-on-surface mb-6 border-b border-outline-variant/40 pb-3 flex items-center justify-between">
                    <span>2. Delivery Address in India</span>
                    <span className="text-xs font-sans text-emerald-800 uppercase tracking-widest font-medium">
                      Free Pan-India Express
                    </span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        First Name <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="firstName"
                        value={formData.firstName}
                        onChange={handleFieldChange}
                        placeholder="e.g. Rohan"
                        hasError={!!errors.firstName}
                      />
                      {errors.firstName && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.firstName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Last Name
                      </label>
                      <LuxuryField
                        id="lastName"
                        value={formData.lastName}
                        onChange={handleFieldChange}
                        placeholder="e.g. Sharma"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Flat / House No. / Building / Street <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="address"
                        value={formData.address}
                        onChange={handleFieldChange}
                        placeholder="Flat 402, Royal Palms, Link Road"
                        hasError={!!errors.address}
                      />
                      {errors.address && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Area / Locality / Landmark (Optional)
                      </label>
                      <LuxuryField
                        id="apartment"
                        value={formData.apartment || ""}
                        onChange={handleFieldChange}
                        placeholder="Near Metro Station / Opposite Grand Mall"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        PIN Code (6 digits) <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="postalCode"
                        value={formData.postalCode}
                        onChange={handleFieldChange}
                        placeholder="e.g. 400050, 110001"
                        numericOnly
                        maxLength={6}
                        hasError={!!errors.postalCode}
                      />
                      {errors.postalCode && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.postalCode}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        City / Town <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxuryField
                        id="city"
                        value={formData.city}
                        onChange={handleFieldChange}
                        placeholder="Mumbai, Bengaluru, Delhi, etc."
                        hasError={!!errors.city}
                      />
                      {errors.city && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.city}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        State <span className="text-[#c5a368] font-bold">•</span>
                      </label>
                      <LuxurySelect
                        id="state"
                        value={formData.state || "Maharashtra"}
                        options={INDIAN_STATES}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Country
                      </label>
                      <div className="w-full bg-surface border-b border-outline-variant py-2.5 px-0 text-sm text-on-surface uppercase font-medium">
                        India 🇮🇳
                      </div>
                    </div>
                  </div>
                </section>

                {/* MOBILE-ONLY: Order Summary & Total Amount inserted right here on mobile screens */}
                <div className="block lg:hidden">
                  <div className="bg-surface-container p-6 border border-outline-variant/30 space-y-6">
                    <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
                      <h2 className="font-serif text-xl text-on-surface">Order Summary</h2>
                      <span className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">
                        {items.length} {items.length === 1 ? "Item" : "Items"}
                      </span>
                    </div>

                    {renderOrderSummaryItems()}
                    {renderCostBreakdown()}
                  </div>
                </div>

                {/* 3. Preferred Payment Mode & Notes */}
                <section>
                  <h2 className="font-serif text-xl text-on-surface mb-6 border-b border-outline-variant/40 pb-3 flex items-center justify-between">
                    <span>3. Payment & Delivery Options</span>
                    <span className="text-xs font-sans text-emerald-800 uppercase tracking-widest font-medium">
                      UPI / COD / Net Banking
                    </span>
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Preferred Payment Mode
                      </label>
                      <LuxurySelect
                        id="paymentMethod"
                        value={formData.paymentMethod || "UPI (Google Pay / PhonePe / Paytm / QR)"}
                        options={[
                          "UPI (Google Pay / PhonePe / Paytm / QR)",
                          "Cash on Delivery (COD)",
                          "Net Banking / IMPS / NEFT",
                          "Credit / Debit Card via WhatsApp Link",
                        ]}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans font-semibold uppercase tracking-widest text-on-surface-variant mb-2">
                        Special Delivery or Gifting Message (Optional)
                      </label>
                      <LuxuryField
                        id="notes"
                        value={formData.notes || ""}
                        onChange={handleFieldChange}
                        placeholder="Gift message card or society gate delivery instructions..."
                      />
                    </div>
                  </div>
                </section>

                {/* Final Submit Trigger Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-emerald-800 hover:bg-emerald-900 active:bg-emerald-950 text-white font-sans text-xs sm:text-sm uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2.5 sm:gap-3 shadow-lg rounded-xs cursor-pointer text-center leading-normal"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0 fill-white/20 text-white" />
                    <span>Send Order to Sreedha WhatsApp Concierge</span>
                  </button>
                  <p className="text-center text-[11px] text-on-surface-variant mt-3 uppercase tracking-wider">
                    Clicking opens WhatsApp directly with your formatted Indian order slip.
                  </p>
                </div>

                {/* Mobile-Only Trust Badges */}
                <div className="block lg:hidden pt-4 border-t border-outline-variant/20 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                    <Truck className="w-4 h-4 text-primary shrink-0" />
                    <span>Complimentary insured Blue Dart / Express delivery across India</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                    <QrCode className="w-4 h-4 text-primary shrink-0" />
                    <span>Instant UPI / GPay / PhonePe payment confirmation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                    <Sparkles className="w-4 h-4 text-primary shrink-0" />
                    <span>Includes complimentary matching tester vial</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                    <span>Zero login required • Direct WhatsApp checkout</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Desktop-Only Sticky Order Summary (5 cols on desktop, hidden on mobile) */}
              <div className="hidden lg:block lg:col-span-5 sticky top-28">
                <div className="bg-surface-container p-6 md:p-8 border border-outline-variant/30 space-y-6">
                  <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
                    <h2 className="font-serif text-xl text-on-surface">Order Summary</h2>
                    <span className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">
                      {items.length} {items.length === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  {renderOrderSummaryItems()}
                  {renderCostBreakdown()}

                  {/* Desktop Trust Highlights */}
                  <div className="pt-4 border-t border-outline-variant/20 space-y-3">
                    <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                      <Truck className="w-4 h-4 text-primary shrink-0" />
                      <span>Complimentary insured Blue Dart / Express delivery across India</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                      <QrCode className="w-4 h-4 text-primary shrink-0" />
                      <span>Instant UPI / GPay / PhonePe payment confirmation</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                      <Sparkles className="w-4 h-4 text-primary shrink-0" />
                      <span>Includes complimentary matching tester vial</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      <span>Zero login required • Direct WhatsApp checkout</span>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#141614] border-t border-[#c5a368]/30 w-full py-8 px-margin-mobile md:px-margin-desktop text-center text-xs text-[#a39f97] mt-auto">
        <div className="max-w-container-max mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© {new Date().getFullYear()} SREEDHA LUXURY FRAGRANCES (INDIA). ALL RIGHTS RESERVED.</span>
          <span className="uppercase tracking-widest text-[10px] text-[#e8cb8d]">
            Encrypted Order Dispatch • WhatsApp Concierge • Pan-India Delivery
          </span>
        </div>
      </footer>
    </div>
  );
}
