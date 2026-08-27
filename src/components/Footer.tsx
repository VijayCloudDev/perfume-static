"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles, Truck, QrCode } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-[#111311] border-t border-[#c5a368]/30 text-[#eae7e0]">
      {/* Brand Highlights Bar */}
      <div className="border-b border-[#c5a368]/20 py-10 px-margin-mobile md:px-margin-desktop bg-[#161816]">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#202420] border border-[#c5a368]/40 flex items-center justify-center text-[#e8cb8d] shadow-sm">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base font-medium text-white">Pan-India Express Delivery</h4>
              <p className="text-xs text-[#a8a49c] mt-0.5">Complimentary express shipping to 19,000+ PIN codes</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#202420] border border-[#c5a368]/40 flex items-center justify-center text-[#e8cb8d] shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base font-medium text-white">Kannauj & Mysore Distillation</h4>
              <p className="text-xs text-[#a8a49c] mt-0.5">Pure botanical hydro-distillation in copper degs</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#202420] border border-[#c5a368]/40 flex items-center justify-center text-[#e8cb8d] shadow-sm">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base font-medium text-white">WhatsApp UPI & COD Checkout</h4>
              <p className="text-xs text-[#a8a49c] mt-0.5">Instant order confirmation with GPay / PhonePe / Paytm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand Column with Crown Logo & Radiant Gold Wordmark */}
        <div className="md:col-span-4 space-y-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 shrink-0 drop-shadow-[0_0_15px_rgba(230,193,131,0.5)]">
              <Image src="/logo.png" alt="Sreedha" fill className="object-contain" />
            </div>
            <span className="font-serif text-3xl tracking-[0.25em] uppercase font-bold bg-gradient-to-r from-[#f7e7c4] via-[#edd39b] to-[#c5a368] bg-clip-text text-transparent">
              SREEDHA
            </span>
          </Link>
          <p className="font-sans text-sm text-[#b5b1a8] leading-relaxed max-w-sm">
            Reviving royal Indian perfumery through rare botanicals, ancient Kannauj distillation, and modern quiet luxury. Distilled in Mysore, Kannauj, and Assam.
          </p>
          <div className="pt-2">
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#e8cb8d] hover:text-[#fff0cc] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Direct Line: {siteConfig.displayWhatsappNumber}</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#e8cb8d]">
            Collections
          </h3>
          <ul className="space-y-3 text-sm text-[#c8c4bc]">
            <li>
              <Link href="/product/velvet-rose" className="hover:text-[#e8cb8d] transition-colors">
                Gulab-E-Khaas
              </Link>
            </li>
            <li>
              <Link href="/product/oud-silence" className="hover:text-[#e8cb8d] transition-colors">
                Assam Royale Oud
              </Link>
            </li>
            <li>
              <Link href="/product/lumiere" className="hover:text-[#e8cb8d] transition-colors">
                Noor-E-Subah
              </Link>
            </li>
            <li>
              <Link href="/product/sandalwood-blush" className="hover:text-[#e8cb8d] transition-colors">
                Mysore Chandan
              </Link>
            </li>
            <li>
              <Link href="/product/neroli-portofino" className="hover:text-[#e8cb8d] transition-colors">
                Madurai Mogra
              </Link>
            </li>
          </ul>
        </div>

        {/* Client Care */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#e8cb8d]">
            Client Care
          </h3>
          <ul className="space-y-3 text-sm text-[#c8c4bc]">
            <li>
              <Link href="/checkout" className="hover:text-[#e8cb8d] transition-colors">
                Direct WhatsApp Order
              </Link>
            </li>
            <li>
              <Link href="/#craftsmanship" className="hover:text-[#e8cb8d] transition-colors">
                Artisanal Process
              </Link>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[#e8cb8d] transition-colors">
                Concierge Inquiries
              </a>
            </li>
            <li>
              <span className="text-[#a39f97] cursor-default">Pan-India Express Tracking</span>
            </li>
          </ul>
        </div>

        {/* Newsletter / The Gazette */}
        <div className="md:col-span-4 space-y-4">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#e8cb8d]">
            The Sreedha Gazette
          </h3>
          <p className="text-xs text-[#b5b1a8] leading-relaxed">
            Receive private olfactory previews, seasonal harvest releases from Kannauj & Kashmir, and festive concierge invitations.
          </p>

          {subscribed ? (
            <div className="flex items-center gap-2 text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 py-3 px-4 text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Thank you for joining our royal circle.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} autoComplete="off" data-lpignore="true" className="relative mt-2">
              <input
                type="email"
                required
                autoComplete="off"
                data-lpignore="true"
                data-1p-ignore="true"
                data-form-type="other"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-[#1c1e1c] border-b border-[#c5a368]/40 py-3 pr-10 pl-3 text-sm text-white placeholder:text-[#88847c] focus:border-[#e8cb8d] focus:ring-0 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-3 text-[#e8cb8d] hover:text-white transition-colors p-1"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Copyright Sub-footer */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-[#c5a368]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#9c9890]">
        <div>
          © {new Date().getFullYear()} SREEDHA LUXURY FRAGRANCES (INDIA). ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6 uppercase tracking-widest text-[11px] text-[#e8cb8d]">
          <span>Indian Haute Parfumerie</span>
          <span>•</span>
          <span>Zero Account Required</span>
          <span>•</span>
          <span>Pan-India WhatsApp Checkout</span>
        </div>
      </div>
    </footer>
  );
};
