"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { ScentFinderModal } from "@/components/ScentFinderModal";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBag,
  MessageCircle,
  Check,
  ChevronDown,
  Sparkles,
  Quote,
  ShieldCheck,
  Truck,
  RotateCcw,
  QrCode,
} from "lucide-react";
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl, formatINR } from "@/config/site";

export interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<"50ml" | "100ml">("50ml");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isScentFinderOpen, setIsScentFinderOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const [openAccordion, setOpenAccordion] = useState<string | null>("notes");

  const currentVariant =
    product.variants.find((v) => v.size === selectedSize) || product.variants[0];

  const handleAddToCart = () => {
    addItem(product, selectedSize, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleWhatsAppOrder = () => {
    const orderId = `SRD-${Math.floor(10000 + Math.random() * 90000)}`;
    const items = [
      {
        name: product.name,
        size: selectedSize,
        quantity: 1,
        price: currentVariant.price,
      },
    ];

    const message = buildWhatsAppOrderMessage(
      orderId,
      items,
      {
        firstName: "Customer",
        lastName: "",
        email: "Via WhatsApp",
        phone: "Direct WhatsApp Message",
        address: "Will share delivery location & PIN code in chat",
        city: "India",
        postalCode: "",
        country: "India",
        notes: `Product Page 1-Click Order for ${product.name} (${selectedSize})`,
      },
      currentVariant.price,
      0
    );

    window.open(getWhatsAppOrderUrl(message), "_blank");
  };

  const toggleAccordion = (section: string) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <Header onOpenScentFinder={() => setIsScentFinderOpen(true)} />

      <main className="flex-grow pt-28">
        {/* Product Hero Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 md:py-16">
          {/* Breadcrumbs */}
          <nav className="mb-8 flex items-center text-xs uppercase tracking-[0.18em] text-on-surface-variant gap-2 font-medium">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#collections" className="hover:text-primary transition-colors">
              Indian Haute Parfumerie
            </Link>
            <span>/</span>
            <span className="text-on-surface font-semibold">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Product Images (7 cols) */}
            <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
              {/* Main Image */}
              <div className="flex-1 aspect-[4/5] bg-surface-container-low relative overflow-hidden img-zoom-container shadow-sm border border-outline-variant/30">
                <Image
                  src={product.gallery[activeImageIndex] || product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-700"
                />
              </div>

              {/* Thumbnails */}
              {product.gallery.length > 1 && (
                <div className="flex md:flex-col gap-3 shrink-0">
                  {product.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-20 md:w-20 md:h-24 relative overflow-hidden border transition-all ${
                        activeImageIndex === idx
                          ? "border-primary ring-1 ring-primary"
                          : "border-outline-variant/50 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details & Actions (5 cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#efeeeb] text-[11px] font-sans font-semibold uppercase tracking-[0.2em] px-3 py-1 text-primary mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{product.category} • Distilled in India</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl text-on-surface mb-2">
                  {product.name}
                </h1>
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                  {product.subtitle}
                </p>
              </div>

              {/* Price in INR */}
              <div className="flex items-baseline gap-4 border-b border-outline-variant/30 pb-5">
                <span className="font-sans text-2xl font-bold text-on-surface">
                  {formatINR(currentVariant.price)}
                </span>
                <span className="text-xs text-emerald-800 font-medium tracking-wide">
                  ✓ Free Pan-India Express Delivery
                </span>
              </div>

              {/* Description */}
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {product.description}
              </p>

              {/* Fragrance Notes Chips */}
              <div className="space-y-3 pt-2">
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-on-surface">
                  Signature Botanical Extracts
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.primaryNotes.map((note) => (
                    <span
                      key={note}
                      className="bg-[#efeeeb] text-xs font-medium text-on-surface px-3 py-1 rounded-full uppercase tracking-wider"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs uppercase tracking-[0.2em] font-semibold text-on-surface">
                  <span>Select Volume</span>
                  <span className="text-on-surface-variant font-normal">Eau de Parfum Concentrate</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {product.variants.map((v) => (
                    <button
                      key={v.size}
                      onClick={() => setSelectedSize(v.size)}
                      className={`py-3.5 border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                        selectedSize === v.size
                          ? "border-primary bg-primary/5 text-on-surface ring-1 ring-primary"
                          : "border-outline-variant hover:border-primary text-on-surface-variant"
                      }`}
                    >
                      <span className="font-sans text-sm font-semibold uppercase">{v.size}</span>
                      <span className="text-xs font-semibold text-primary">{formatINR(v.price)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Purchase Actions */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 px-6 bg-primary text-white font-sans text-xs uppercase tracking-wider font-semibold hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center gap-2.5 shadow-md"
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 shrink-0" />
                      <span>Add to Bag • {formatINR(currentVariant.price)}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-4 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-sans text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2.5 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 fill-emerald-100/20" />
                  <span>Order on WhatsApp (UPI / COD)</span>
                </button>
              </div>

              {/* Accordions */}
              <div className="border-t border-outline-variant/30 pt-4 space-y-3">
                {/* Note Pyramid Accordion */}
                <div className="border-b border-outline-variant/20 pb-3">
                  <button
                    onClick={() => toggleAccordion("notes")}
                    className="w-full flex justify-between items-center py-2 text-xs uppercase tracking-[0.18em] font-semibold text-on-surface hover:text-primary transition-colors"
                  >
                    <span>Olfactory Pyramid (Top, Heart, Base)</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === "notes" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === "notes" && (
                    <div className="pt-3 pb-2 space-y-3 text-xs text-on-surface-variant font-sans">
                      <div>
                        <strong className="text-on-surface uppercase tracking-wider block mb-1">
                          Top Notes:
                        </strong>
                        <span>{product.notesPyramid.top.join(", ")}</span>
                      </div>
                      <div>
                        <strong className="text-on-surface uppercase tracking-wider block mb-1">
                          Heart Notes:
                        </strong>
                        <span>{product.notesPyramid.heart.join(", ")}</span>
                      </div>
                      <div>
                        <strong className="text-on-surface uppercase tracking-wider block mb-1">
                          Base Notes:
                        </strong>
                        <span>{product.notesPyramid.base.join(", ")}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Ingredients Accordion */}
                <div className="border-b border-outline-variant/20 pb-3">
                  <button
                    onClick={() => toggleAccordion("ingredients")}
                    className="w-full flex justify-between items-center py-2 text-xs uppercase tracking-[0.18em] font-semibold text-on-surface hover:text-primary transition-colors"
                  >
                    <span>Ingredients & Purity Promise</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === "ingredients" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === "ingredients" && (
                    <div className="pt-3 pb-2 text-xs text-on-surface-variant leading-relaxed space-y-1">
                      <p>{product.ingredients}</p>
                      <p className="text-primary font-medium pt-1">
                        ✓ 100% IFRA Compliant • Vegan • Cruelty-Free • No Phthalates
                      </p>
                    </div>
                  )}
                </div>

                {/* Shipping & Returns Accordion */}
                <div className="border-b border-outline-variant/20 pb-3">
                  <button
                    onClick={() => toggleAccordion("shipping")}
                    className="w-full flex justify-between items-center py-2 text-xs uppercase tracking-[0.18em] font-semibold text-on-surface hover:text-primary transition-colors"
                  >
                    <span>Complimentary Pan-India Delivery & Returns</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === "shipping" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === "shipping" && (
                    <div className="pt-3 pb-2 text-xs text-on-surface-variant leading-relaxed space-y-2">
                      <p>
                        • <strong>Complimentary Pan-India Express</strong> delivered in 2–4 business days via Blue Dart / Delhivery.
                      </p>
                      <p>
                        • Every flacon includes a complimentary 2ml match tester vial so you can try the scent before unwrapping the main box.
                      </p>
                      <p>• Hassle-free 7-day return policy for sealed presentation flacons.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Perfumer Notes Bento Grid Section */}
        <section className="bg-surface-container-low py-20 border-y border-outline-variant/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-14">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block mb-2">
                Ancient Heritage & Modern Craft
              </span>
              <h2 className="font-serif text-3xl text-on-surface mb-4">
                Notes from the Master Perfumer
              </h2>
              <div className="gold-divider mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              {/* Feature Quote Card (2 cols) */}
              <div className="md:col-span-2 md:row-span-1 bg-surface p-8 md:p-12 flex flex-col justify-center relative overflow-hidden border border-outline-variant/30">
                <Quote className="w-10 h-10 text-primary-gold mb-4 opacity-50" />
                <p className="font-serif text-xl md:text-2xl text-on-surface mb-4 leading-relaxed italic">
                  "{product.perfumerQuote?.text || "Indian botanicals hold a spiritual connection between earth and soul."}"
                </p>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                  {product.perfumerQuote?.author || "Master Attar Perfumer"}
                </span>
              </div>

              {/* Sourcing Card */}
              <div className="bg-surface p-8 flex flex-col justify-between border border-outline-variant/30">
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-primary mb-2">
                    Botanical Origin
                  </h4>
                  <h3 className="font-serif text-2xl text-on-surface mb-3">
                    {product.sourcing.location}
                  </h3>
                </div>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                  {product.sourcing.description}
                </p>
              </div>

              {/* Vessel Design Card */}
              <div className="md:col-span-3 bg-surface p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-outline-variant/30">
                <div className="space-y-2">
                  <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-primary">
                    Royal Monolith Flacon
                  </h4>
                  <h3 className="font-serif text-xl md:text-2xl text-on-surface">
                    Architectural Glass & Brushed Brass
                  </h3>
                  <p className="font-sans text-xs text-on-surface-variant max-w-2xl leading-relaxed">
                    {product.vesselDetails}
                  </p>
                </div>
                <div className="shrink-0 flex gap-4 text-xs font-medium uppercase tracking-wider text-on-surface-variant">
                  <span className="border border-outline-variant px-4 py-2 bg-surface-container">Heavy Base Crystal</span>
                  <span className="border border-outline-variant px-4 py-2 bg-surface-container">Magnetic Crown Cap</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* You May Also Like Section */}
        {relatedProducts.length > 0 && (
          <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20">
            <div className="text-center mb-12">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-primary font-semibold block mb-2">
                Discover Complementary Aromas
              </span>
              <h2 className="font-serif text-3xl text-on-surface mb-4">
                You May Also Like
              </h2>
              <div className="gold-divider mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <ScentFinderModal
        isOpen={isScentFinderOpen}
        onClose={() => setIsScentFinderOpen(false)}
      />
    </div>
  );
}
