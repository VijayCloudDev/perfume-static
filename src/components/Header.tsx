"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Menu, X, Sparkles, MessageCircle, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeaderProps {
  onOpenScentFinder?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenScentFinder }) => {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    // Check initial route
    if (pathname === "/checkout") {
      setActiveSection("checkout");
      return;
    }
    if (pathname.startsWith("/product")) {
      setActiveSection("collections");
      return;
    }

    // Scroll spy for homepage sections
    const handleScrollSpy = () => {
      if (pathname !== "/") return;

      const collectionsEl = document.getElementById("collections");
      const craftsmanshipEl = document.getElementById("craftsmanship");

      const scrollY = window.scrollY;

      if (craftsmanshipEl && scrollY >= craftsmanshipEl.offsetTop - 200) {
        setActiveSection("craftsmanship");
      } else if (collectionsEl && scrollY >= collectionsEl.offsetTop - 200) {
        setActiveSection("collections");
      } else {
        setActiveSection("home");
      }
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("hashchange", handleScrollSpy);

    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("hashchange", handleScrollSpy);
    };
  }, [pathname]);

  const handleNavClick = (section: string) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
    setActiveSection("home");
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50 bg-[#121412] text-white shadow-2xl border-b border-[#c5a368]/40">
        {/* Top Announcement Bar */}
        <div className="bg-[#241c0c] text-[#f5e6c8] text-[11px] font-semibold tracking-[0.2em] uppercase text-center py-2 px-4 flex justify-center items-center gap-2 border-b border-[#c5a368]/30">
          <span className="text-[#eec775]">✨ Complimentary Pan-India Express Delivery</span>
          <span className="hidden md:inline text-[#c5a368]">✦</span>
          <span className="hidden md:inline text-[#f5e6c8]">Direct WhatsApp Concierge & UPI Checkout</span>
        </div>

        {/* Main Navbar - Balanced 3-Column Grid */}
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-20 grid grid-cols-12 items-center">
          {/* Column 1: Left Navigation Links (4 cols on desktop) */}
          <div className="col-span-3 md:col-span-4 flex items-center justify-start">
            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-[#f3f1ed] hover:text-[#eec775] focus:outline-none"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 stroke-[1.8]" />
            </button>

            {/* Desktop Left Nav Links */}
            <nav className="hidden md:flex items-center gap-1.5 lg:gap-3 font-sans text-xs uppercase tracking-[0.18em]">
              {/* Home */}
              <Link
                href="/"
                onClick={handleLogoClick}
                className={`px-3 py-1.5 rounded-sm transition-all duration-200 font-semibold ${
                  activeSection === "home"
                    ? "text-[#eec775] bg-[#231e13] border border-[#eec775]/60 shadow-[0_0_10px_rgba(238,199,117,0.2)]"
                    : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5"
                }`}
              >
                Home
              </Link>

              {/* Collections */}
              <Link
                href="/#collections"
                onClick={() => handleNavClick("collections")}
                className={`px-3 py-1.5 rounded-sm transition-all duration-200 font-semibold ${
                  activeSection === "collections"
                    ? "text-[#eec775] bg-[#231e13] border border-[#eec775]/60 shadow-[0_0_10px_rgba(238,199,117,0.2)]"
                    : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5"
                }`}
              >
                Collections
              </Link>

              {/* Indian Heritage */}
              <Link
                href="/#craftsmanship"
                onClick={() => handleNavClick("craftsmanship")}
                className={`px-3 py-1.5 rounded-sm transition-all duration-200 font-semibold ${
                  activeSection === "craftsmanship"
                    ? "text-[#eec775] bg-[#231e13] border border-[#eec775]/60 shadow-[0_0_10px_rgba(238,199,117,0.2)]"
                    : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5"
                }`}
              >
                Heritage
              </Link>
            </nav>
          </div>

          {/* Column 2: Centered Brand Emblem & SREEDHA Logo (6 cols on mobile, 4 cols on desktop) */}
          <div className="col-span-6 md:col-span-4 flex items-center justify-center">
            <Link
              href="/"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 md:gap-3 group py-1.5 px-3 rounded-full hover:bg-white/5 transition-all"
            >
              {/* Crowned Golden Emblem */}
              <div className="relative w-8 h-8 md:w-10 md:h-10 shrink-0 drop-shadow-[0_0_14px_rgba(238,199,117,0.55)] group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.png"
                  alt="Sreedha Royal Logo"
                  fill
                  sizes="40px"
                  priority
                  className="object-contain"
                />
              </div>

              {/* SREEDHA Text */}
              <span className="font-serif text-xl sm:text-2xl md:text-3xl tracking-[0.22em] uppercase font-bold text-[#eec775] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] group-hover:text-[#fff2d1] transition-colors whitespace-nowrap">
                SREEDHA
              </span>
            </Link>
          </div>

          {/* Column 3: Right Actions & Scent Finder (3 cols on mobile, 4 cols on desktop) */}
          <div className="col-span-3 md:col-span-4 flex items-center justify-end gap-3 lg:gap-5">
            {/* Scent Finder Action Button on Desktop */}
            {onOpenScentFinder && (
              <button
                onClick={onOpenScentFinder}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#eec775] hover:text-white hover:bg-white/5 border border-[#eec775]/40 rounded-sm transition-all duration-200 font-semibold uppercase tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#eec775]" />
                <span>Scent Finder</span>
              </button>
            )}

            {/* WhatsApp Concierge */}
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Namaste Sreedha Concierge, I would like assistance with choosing a fragrance.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs text-[#f3f1ed] hover:text-[#eec775] transition-colors tracking-widest uppercase font-semibold"
              title="Chat with Sreedha Concierge on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span className="hidden xl:inline">Concierge</span>
            </a>

            {/* Shopping Bag */}
            <button
              onClick={openCart}
              className="relative p-2 text-[#f3f1ed] hover:text-[#eec775] transition-colors focus:outline-none group flex items-center gap-2 font-semibold"
              aria-label="Shopping Bag"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
                {totalItems > 0 && (
                  <span className="absolute -top-2.5 -right-2.5 bg-[#eec775] text-[#121412] font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden md:inline font-sans text-xs tracking-widest uppercase text-[#f3f1ed] group-hover:text-[#eec775]">
                Bag {totalItems > 0 ? `(${totalItems})` : ""}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-[#121412] border-r border-[#c5a368]/40 h-full shadow-2xl z-10 flex flex-col p-8 justify-between text-white">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-[#c5a368]/30">
                <div className="flex items-center gap-3">
                  <div className="relative w-9 h-9 drop-shadow-[0_0_12px_rgba(238,199,117,0.5)]">
                    <Image src="/logo.png" alt="Sreedha" fill className="object-contain" />
                  </div>
                  <span className="font-serif text-2xl tracking-[0.22em] uppercase font-bold text-[#eec775]">
                    SREEDHA
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#f3f1ed] hover:text-[#eec775]"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6 stroke-[1.8]" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-3 font-sans text-sm uppercase tracking-[0.2em]">
                {/* Mobile Home */}
                <Link
                  href="/"
                  onClick={handleLogoClick}
                  className={`py-3 px-4 rounded-sm transition-all font-semibold flex items-center justify-between ${
                    activeSection === "home"
                      ? "text-[#eec775] bg-[#231e13] border-l-4 border-[#eec775] shadow-inner"
                      : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5 border-b border-white/5"
                  }`}
                >
                  <span>Home</span>
                  {activeSection === "home" && <Check className="w-4 h-4 text-[#eec775]" />}
                </Link>

                {/* Mobile Collections */}
                <Link
                  href="/#collections"
                  onClick={() => handleNavClick("collections")}
                  className={`py-3 px-4 rounded-sm transition-all font-semibold flex items-center justify-between ${
                    activeSection === "collections"
                      ? "text-[#eec775] bg-[#231e13] border-l-4 border-[#eec775] shadow-inner"
                      : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5 border-b border-white/5"
                  }`}
                >
                  <span>Collections</span>
                  {activeSection === "collections" && <Check className="w-4 h-4 text-[#eec775]" />}
                </Link>

                {/* Mobile Indian Heritage */}
                <Link
                  href="/#craftsmanship"
                  onClick={() => handleNavClick("craftsmanship")}
                  className={`py-3 px-4 rounded-sm transition-all font-semibold flex items-center justify-between ${
                    activeSection === "craftsmanship"
                      ? "text-[#eec775] bg-[#231e13] border-l-4 border-[#eec775] shadow-inner"
                      : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5 border-b border-white/5"
                  }`}
                >
                  <span>Indian Heritage</span>
                  {activeSection === "craftsmanship" && <Check className="w-4 h-4 text-[#eec775]" />}
                </Link>

                {/* Scent Finder Modal */}
                {onOpenScentFinder && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenScentFinder();
                    }}
                    className="text-left text-[#eec775] font-semibold flex items-center gap-2 py-3 px-4 rounded-sm hover:bg-white/5 border-b border-white/5"
                  >
                    <Sparkles className="w-4 h-4 text-[#eec775]" />
                    <span>Fragrance Quiz / Scent Finder</span>
                  </button>
                )}

                {/* Direct Checkout Link */}
                <Link
                  href="/checkout"
                  onClick={() => handleNavClick("checkout")}
                  className={`py-3 px-4 rounded-sm transition-all font-semibold flex items-center justify-between ${
                    activeSection === "checkout"
                      ? "text-[#eec775] bg-[#231e13] border-l-4 border-[#eec775] shadow-inner"
                      : "text-[#d8d5ce] hover:text-[#eec775] hover:bg-white/5 border-b border-white/5"
                  }`}
                >
                  <span>Direct Checkout</span>
                  {activeSection === "checkout" && <Check className="w-4 h-4 text-[#eec775]" />}
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#c5a368]/30 space-y-4">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Namaste Sreedha Concierge, I would like to inquire about your perfume collection.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white uppercase text-xs tracking-widest font-medium transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge (+91)</span>
              </a>
              <p className="text-center text-xs text-[#a8a49c]">
                Distilled in Kannauj, Mysore & Assam.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
