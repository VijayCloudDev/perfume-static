"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ScentFinderModal } from "@/components/ScentFinderModal";
import { PRODUCTS } from "@/data/products";
import { siteConfig } from "@/config/site";
import { Sparkles, MessageCircle, ArrowRight, Star, Droplets, Compass } from "lucide-react";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isScentFinderOpen, setIsScentFinderOpen] = useState<boolean>(false);

  const categories = ["All", "Floral", "Woody", "Fresh", "Amber"];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen bg-[#faf9f6]">
      <Header onOpenScentFinder={() => setIsScentFinderOpen(true)} />

      <main className="flex-grow pt-28">
        {/* Hero Section */}
        <section className="relative w-full h-[800px] md:h-[900px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRUolvmNw5GUGhvrIt7raiD1mDteHRz0NkbYwdPL88fT0CCx22pR7TGIjV2JnJoz4xory28OGeoZfPAsvuVeaw1EhSZ-ETVsR1VZb84a_aB-GSkmDuhCCMcSgKwpSGrdjU4RDv5CnKXjBf_7xDgFgQwz60Vhv1RKkDznRVaXLyziwsit3BMeoOyF5CMDedoATjHqIMgF6V0ronqsCHoK5yYln1W3h8iJQzghhMREzS3E2QzWyK3YzZpw"
              alt="Sreedha - The Essence of Indian Haute Parfumerie"
              fill
              priority
              className="object-cover opacity-90 scale-105 animate-subtle-float"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#141614]/30 via-surface/40 to-surface/95"></div>
          </div>

          <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop flex flex-col items-center max-w-3xl mx-auto">
            {/* Crowned Royal Emblem with High-Contrast Luxury Medallion */}
            <div className="relative mb-5 group">
              <div className="relative w-20 h-20 md:w-24 md:h-24 p-3 rounded-full bg-[#121312]/92 backdrop-blur-md border-2 border-[#c5a368]/80 shadow-[0_0_35px_rgba(197,163,104,0.45)] flex items-center justify-center transition-transform hover:scale-105">
                <div className="relative w-full h-full drop-shadow-[0_0_10px_rgba(255,223,150,0.5)]">
                  <Image
                    src="/logo.png"
                    alt="Sreedha Royal Emblem"
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 bg-[#121312]/85 backdrop-blur-sm border border-[#c5a368]/50 px-5 py-2 mb-6 text-[11px] uppercase tracking-[0.25em] font-semibold text-[#f5e6c8] shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-[#e8cb8d]" />
              <span>Royal Indian Parfumerie • Kannauj & Mysore</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-on-surface mb-6 leading-[1.1] tracking-tight">
              The Essence of Light
            </h1>

            <p className="font-sans text-base sm:text-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed font-light">
              Centuries-old Indian botanical distillation meets modern quiet luxury. Pure Kannauj Rose, Mysore Sandalwood & Assam Oud. Zero login, instant WhatsApp order.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href="#collections"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-white font-sans text-xs uppercase px-9 py-4 hover:bg-on-primary-fixed-variant transition-all tracking-[0.2em] font-medium shadow-md hover:shadow-lg"
              >
                <span>Explore Royal Scents</span>
              </a>

              <button
                onClick={() => setIsScentFinderOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-[#141614] text-[#141614] hover:bg-[#141614] hover:text-white font-sans text-xs uppercase px-8 py-4 transition-all tracking-[0.2em] font-semibold bg-surface/85 backdrop-blur-sm"
              >
                <Sparkles className="w-3.5 h-3.5 mr-2 text-primary-gold" />
                <span>Take Scent Quiz</span>
              </button>
            </div>
          </div>
        </section>

        {/* Collections Section */}
        <section
          id="collections"
          className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20 md:py-28"
        >
          <div className="text-center mb-12">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block mb-2">
              Royal Indian Masterpieces
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-on-surface mb-4">
              Signature Fragrances
            </h2>
            <div className="gold-divider mx-auto mb-8"></div>

            {/* Category Filter Pills with Royal Gold Active State */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase font-sans tracking-[0.18em] px-6 py-2.5 transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-[#121412] text-[#eec775] border-2 border-[#c5a368] shadow-[0_0_12px_rgba(238,199,117,0.3)] font-bold scale-105"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-dim border border-outline-variant/40 hover:border-primary font-medium"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Interactive Scent Quiz Banner */}
        <section className="bg-[#efeeeb] border-y border-outline-variant/30 py-16 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-8 bg-surface p-8 md:p-12 border border-outline-variant/40 shadow-sm">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-1.5 text-primary text-xs uppercase font-semibold tracking-[0.2em]">
                <Compass className="w-4 h-4 text-primary-gold" />
                <span>Personal Olfactory Consultation</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-on-surface">
                Unsure which Vedic or modern essence matches your aura?
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed font-light">
                Take our 1-minute Indian Scent Diagnostic to match your temperament with the purest Kannauj florals, Assam woods, or Mysore sandalwood.
              </p>
            </div>

            <button
              onClick={() => setIsScentFinderOpen(true)}
              className="shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-primary text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-on-primary-fixed-variant transition-colors"
            >
              <span>Launch Scent Finder</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Brand Story & Indian Heritage */}
        <section
          id="craftsmanship"
          className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 md:py-32"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="space-y-6">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block">
                Indian Perfumery Heritage
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-on-surface leading-tight">
                Crafted in Kannauj & Mysore, Distilled with Reverence
              </h2>
              <div className="gold-divider"></div>
              <p className="font-sans text-base text-on-surface-variant leading-relaxed">
                India has been the fragrant heart of the world for millennia. In Kannauj, master distillers continue the ancient Deg-Bhapka hydro-distillation method in pure copper cauldrons over wood fires.
              </p>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                At Sreedha, we pair these revered botanical techniques with contemporary French high-perfumery standards. From wild Assam agarwood to government-certified Mysore sandalwood, each flacon is an intimate testament to Indian royal heritage.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
                <div>
                  <h4 className="font-serif text-xl text-on-surface mb-1">100% Ethical</h4>
                  <p className="text-xs text-on-surface-variant">Sustainably harvested botanical essences</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl text-on-surface mb-1">Royal Vessels</h4>
                  <p className="text-xs text-on-surface-variant">Heavy crystal flacons with magnetic crown caps</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden shadow-lg img-zoom-container">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIMntlzU3hexnrwTnfmTwITJ4LV6eoNb75dOAPlbgqXlouR9-F49Jn1ZO9QElFiGKoHdE6i2pE08n3HpsUjkqYl2vHbL1YrH_GpP80NjFZJ9wdH9X3D1TRkK4GwnAJW3-Uc_bYqTap9E1bWQkWh0hddwEs0YgE843KZTSgZpIE-7QpDrsnGXo6MEa7z_Hrp32_oOKbtifQXf8o7uTbP0BBMCV5b-1VJIxzkCvA87vXq23shnUJBiBY7g"
                alt="Artisanal Indian Perfumery Laboratory"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Master Perfumer Quote Banner */}
        <section className="bg-[#141614] text-white py-20 px-margin-mobile md:px-margin-desktop border-y border-[#c5a368]/30">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Droplets className="w-8 h-8 text-[#e8cb8d] mx-auto opacity-90" />
            <blockquote className="font-serif text-2xl md:text-3xl text-[#f7e7c4] italic leading-relaxed">
              "The scent of wet Kannauj earth and morning rose is not just fragrance—it is the soul of Bharat in a bottle."
            </blockquote>
            <div className="font-sans text-xs uppercase tracking-[0.2em] text-[#e8cb8d] font-semibold">
              — Master Attar Distiller, Pt. Sharma, Kannauj
            </div>
          </div>
        </section>

        {/* Editorial Instagram / Visual Grid */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block mb-1">
                Visual Sanctuary
              </span>
              <h2 className="font-serif text-2xl md:text-3xl text-on-surface">
                @SREEDHAFRAGRANCES
              </h2>
            </div>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs text-primary uppercase tracking-[0.2em] hover:text-primary-gold-dark flex items-center gap-2 font-medium"
            >
              <span>Connect on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square bg-surface-container-low img-zoom-container relative overflow-hidden">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjLDMXGyXxw473YZB5_eu1JdOYkbk4_-Y2gG4awmCrwq3K6OkU4lFUWv4tK8agGBT0cVhff6xNfUYtkYQZyEJuY_bgbXd9TeuoTRWAg4afymBg_iSatumDm4oTUon83tEEiXRIIlfY9wpQlNc5EKpXiRnaUF42U0xqSWuNFIFhopNcVH5x8xIUHOthF3v80rOgdVqTjYXfZ6YeyqmkL3VlnO0X9rr_ANHtHWjqpuDQ6GWlL1yvEbEu2Q"
                alt="Kannauj Damask Rose Petals"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-square bg-surface-container-low img-zoom-container relative overflow-hidden">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXD7DdZp6_CroVM0nRXfmZX0Zziwe8demdcUBgno4EwKhyNF0svQsCf6pNueMRbXefuhSVv6g4Lym6LpgsXmWNpAsIPGuuAr1uXlJ7dDcwXfqxu0kHNle4gsfNDKpoyiMnsnLFG4ctgZxGyyJDZfwRNheNyZnXuAE8jMC8krxVy9GqCgo4Bg3XmsNG6AAc0a-ZMwsdJA4GYIGdx8urY_ZTZD7WNA_MJ-FK-IeaTjzkl6yXKsQ8BoUPzA"
                alt="Vanity setup"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-square bg-surface-container-low img-zoom-container relative overflow-hidden">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-Ywqo43FbtjKyfbj7uaBYJMswBKeTghCUFLp5nBgehHfS8vZBYbY1YmNXA5nsKKqohK92l_pfWaq9FFWVhQpMnNkTBvpg-eb0Q5tr49I-jDATeh580oQdWW5aXAs0d0sjbjWfPRGYhMyImMY8PtKYm3u-Pz0gZrJenMXNQU73miVyylyTaN5CcNb1Q0KIb0150bKIqDSJG7y7XQBQUIDUh0SlyskkDy1q6BEquLMqqFkwJeG2q6k_iw"
                alt="Linen texture"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-square bg-surface-container-low img-zoom-container relative overflow-hidden">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIMntlzU3hexnrwTnfmTwITJ4LV6eoNb75dOAPlbgqXlouR9-F49Jn1ZO9QElFiGKoHdE6i2pE08n3HpsUjkqYl2vHbL1YrH_GpP80NjFZJ9wdH9X3D1TRkK4GwnAJW3-Uc_bYqTap9E1bWQkWh0hddwEs0YgE843KZTSgZpIE-7QpDrsnGXo6MEa7z_Hrp32_oOKbtifQXf8o7uTbP0BBMCV5b-1VJIxzkCvA87vXq23shnUJBiBY7g"
                alt="Perfumery laboratory"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* WhatsApp Direct Concierge CTA */}
        <section className="bg-[#141614] text-white py-16 px-margin-mobile md:px-margin-desktop border-t border-[#c5a368]/30">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-2 max-w-xl">
              <span className="text-[#e8cb8d] text-xs uppercase font-sans tracking-[0.2em] font-semibold">
                Direct Indian Concierge Service
              </span>
              <h3 className="font-serif text-3xl text-white">
                Consult directly with a Sreedha Fragrance Specialist
              </h3>
              <p className="text-sm text-[#d8d5ce] font-light">
                Need bespoke wedding gifting, festive packaging, custom bottle engraving, or instant UPI order support?
              </p>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Namaste Sreedha Fragrances, I would like to consult with a fragrance specialist.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-emerald-700 hover:bg-emerald-800 text-white font-sans text-xs uppercase px-8 py-4 tracking-[0.2em] font-medium transition-all shadow-lg shrink-0"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>WhatsApp Concierge (+91)</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {/* Scent Finder Interactive Modal */}
      <ScentFinderModal
        isOpen={isScentFinderOpen}
        onClose={() => setIsScentFinderOpen(false)}
      />
    </div>
  );
}
