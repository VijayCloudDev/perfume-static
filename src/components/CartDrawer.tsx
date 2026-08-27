"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, ArrowRight } from "lucide-react";
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl, formatINR } from "@/config/site";

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalItems,
  } = useCart();

  if (!isCartOpen) return null;

  const handleQuickWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const orderId = `SRD-${Math.floor(10000 + Math.random() * 90000)}`;
    const orderItems = items.map((i) => ({
      name: i.product.name,
      size: i.size,
      quantity: i.quantity,
      price: i.price,
    }));

    const dummyShipping = {
      firstName: "Indian Guest",
      lastName: "Customer",
      email: "Pending via WhatsApp",
      phone: "Via WhatsApp Chat",
      address: "Will share delivery address in chat",
      city: "India",
      postalCode: "",
      country: "India",
      notes: "Quick Cart Checkout",
    };

    const message = buildWhatsAppOrderMessage(orderId, orderItems, dummyShipping, subtotal, 0);
    const url = getWhatsAppOrderUrl(message);
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#faf9f6] shadow-2xl flex flex-col border-l border-[#c5a368]/30">
          {/* Drawer Header with Royal Dark Contrast & Gold Text */}
          <div className="p-6 border-b border-[#c5a368]/30 flex justify-between items-center bg-[#141614] text-white">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 shrink-0 drop-shadow-[0_0_10px_rgba(230,193,131,0.4)]">
                <Image src="/logo.png" alt="Sreedha" fill className="object-contain" />
              </div>
              <div>
                <span className="font-serif text-lg tracking-[0.2em] uppercase font-bold bg-gradient-to-r from-[#f7e7c4] via-[#edd39b] to-[#c5a368] bg-clip-text text-transparent block">
                  SREEDHA
                </span>
                <span className="text-[11px] text-[#c8c4bc] uppercase tracking-wider">
                  Shopping Bag ({totalItems})
                </span>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-[#d8d5ce] hover:text-[#e8cb8d] transition-colors"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Banner */}
          <div className="bg-[#241c0c] py-2.5 px-6 text-center text-xs font-medium text-[#f5e6c8] tracking-wider uppercase flex items-center justify-center gap-2 border-b border-[#c5a368]/20">
            <span>✨ Complimentary Pan-India Express Delivery Included</span>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                  <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                </div>
                <h3 className="font-serif text-lg text-on-surface">Your bag is empty</h3>
                <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
                  Discover our artisanal collection of pure fragrances crafted with rare Indian botanicals.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-4 px-6 py-3 bg-primary text-white text-xs uppercase tracking-widest font-medium hover:bg-on-primary-fixed-variant transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-6 border-b border-outline-variant/20 group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-surface-container-low relative overflow-hidden shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="font-serif text-base text-on-surface hover:text-primary transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="text-on-surface-variant/60 hover:text-primary-gold transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="inline-block bg-[#efeeeb] text-[11px] font-sans font-semibold uppercase px-2 py-0.5 tracking-wider text-on-surface-variant mt-1">
                        {item.size} • {item.product.subtitle}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-outline-variant/50 bg-surface">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, -1)}
                          className="p-1.5 hover:bg-surface-container text-on-surface transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, 1)}
                          className="p-1.5 hover:bg-surface-container text-on-surface transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-sans font-medium text-sm text-on-surface">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-outline-variant/30 bg-surface space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Pan-India Delivery</span>
                  <span className="text-emerald-700 font-medium">Free (Blue Dart / Express)</span>
                </div>
                <div className="flex justify-between font-serif text-lg text-on-surface pt-2 border-t border-outline-variant/10">
                  <span>Estimated Total</span>
                  <span className="font-sans font-semibold text-primary">{formatINR(subtotal)}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                {/* Direct WhatsApp Order Button */}
                <button
                  onClick={handleQuickWhatsAppCheckout}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs uppercase tracking-[0.15em] font-medium transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-100/20" />
                  <span>Instant WhatsApp Order (UPI / COD)</span>
                </button>

                {/* Full Address Checkout */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary hover:bg-on-primary-fixed-variant text-white text-xs uppercase tracking-[0.15em] font-medium transition-all"
                >
                  <span>Enter Address & PIN Code</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-[10px] text-center text-on-surface-variant uppercase tracking-widest">
                🔒 100% Guest Checkout • No Account Required • Pan-India Delivery
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
