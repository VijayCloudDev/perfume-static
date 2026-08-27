"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { X, Sparkles, ArrowRight, RotateCcw, ShoppingBag, MessageCircle } from "lucide-react";
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl, formatINR } from "@/config/site";

interface ScentFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScentFinderModal: React.FC<ScentFinderModalProps> = ({ isOpen, onClose }) => {
  const { addItem } = useCart();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<{
    mood?: string;
    notes?: string;
    occasion?: string;
  }>({});
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  if (!isOpen) return null;

  const handleSelectMood = (mood: string) => {
    setAnswers((prev) => ({ ...prev, mood }));
    setStep(2);
  };

  const handleSelectNotes = (notes: string) => {
    setAnswers((prev) => ({ ...prev, notes }));
    setStep(3);
  };

  const handleSelectOccasion = (occasion: string) => {
    const updated = { ...answers, occasion };
    setAnswers(updated);

    let matchedSlug = "velvet-rose";
    if (updated.mood === "deep" || updated.notes === "woody") {
      matchedSlug = "oud-silence";
    } else if (updated.mood === "fresh" || updated.notes === "citrus") {
      matchedSlug = "lumiere";
    } else if (updated.mood === "sensual" || updated.notes === "spicy") {
      matchedSlug = "sandalwood-blush";
    } else if (updated.notes === "floral") {
      matchedSlug = "velvet-rose";
    } else {
      matchedSlug = "oud-wood";
    }

    const prod = PRODUCTS.find((p) => p.slug === matchedSlug) || PRODUCTS[0];
    setRecommendedProduct(prod);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({});
    setRecommendedProduct(null);
  };

  const handleWhatsAppOrder = () => {
    if (!recommendedProduct) return;
    const orderId = `SRD-${Math.floor(10000 + Math.random() * 90000)}`;
    const items = [
      {
        name: recommendedProduct.name,
        size: "50ml",
        quantity: 1,
        price: recommendedProduct.defaultPrice,
      },
    ];

    const message = buildWhatsAppOrderMessage(
      orderId,
      items,
      {
        firstName: "Quiz Customer",
        lastName: "",
        email: "Via Indian Quiz",
        phone: "WhatsApp Match",
        address: "Will share delivery address in chat",
        city: "India",
        postalCode: "",
        country: "India",
        notes: `Recommended via Sreedha Indian Scent Diagnostic`,
      },
      recommendedProduct.defaultPrice,
      0
    );

    window.open(getWhatsAppOrderUrl(message), "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-[#faf9f6] shadow-2xl z-10 border border-[#c5a368]/40 p-6 md:p-10 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-on-surface-variant hover:text-on-surface transition-colors p-2 z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress header with Sreedha Royal Medallion */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-[#141614] py-1.5 px-4 rounded-full border border-[#c5a368]/40 mb-3 shadow-md">
            <div className="relative w-6 h-6 drop-shadow-[0_0_8px_rgba(230,193,131,0.4)]">
              <Image src="/logo.png" alt="Sreedha" fill className="object-contain" />
            </div>
            <span className="font-serif text-sm tracking-[0.2em] uppercase font-bold bg-gradient-to-r from-[#f7e7c4] via-[#edd39b] to-[#c5a368] bg-clip-text text-transparent">
              SREEDHA
            </span>
          </div>

          <h2 className="font-serif text-2xl md:text-3xl text-on-surface">
            {step < 4 ? "Discover Your Royal Signature Scent" : "Your Botanical Match"}
          </h2>
          {step < 4 && (
            <p className="text-xs text-on-surface-variant mt-1 font-sans tracking-wide">
              Step {step} of 3 • Curated by Indian Master Attar Artisans
            </p>
          )}
        </div>

        {/* Step 1: Mood */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-center text-on-surface mb-6">
              What ambiance or aura do you wish to embody?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleSelectMood("romantic")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Intimate & Romantic
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Kannauj Damask Rose, morning dew, and tender Kashmiri amber.
                </p>
              </button>

              <button
                onClick={() => handleSelectMood("deep")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Deep & Meditative
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Assam wild agarwood, Kannauj Khus vetiver, and temple incense.
                </p>
              </button>

              <button
                onClick={() => handleSelectMood("fresh")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Sunlit & Luminous
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Nilgiri white tea, Himalayan bergamot, and morning dewdrops.
                </p>
              </button>

              <button
                onClick={() => handleSelectMood("sensual")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Sensual & Opulent
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Pure Mysore Sandalwood, Kashmir Kesar saffron, and Ceylon spices.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Preferred Notes */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-center text-on-surface mb-6">
              Which Indian botanical note calls to your soul?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleSelectNotes("floral")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Kannauj Gulab & Kashmir Saffron
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Royal damask rose petals hydro-distilled in pure copper stills.
                </p>
              </button>

              <button
                onClick={() => handleSelectNotes("woody")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Wild Assam Oud & Indian Khus
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Aged Upper Assam agarwood root with cool earthy vetiver.
                </p>
              </button>

              <button
                onClick={() => handleSelectNotes("citrus")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Madurai Mogra & Nilgiri Tea
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Freshly blossomed Jasmine Sambac with coastal orange blossoms.
                </p>
              </button>

              <button
                onClick={() => handleSelectNotes("spicy")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Mysore Chandan & Cinnamon
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Creamy Santalum Album heartwood with rich aromatic spices.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Occasion */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg text-center text-on-surface mb-6">
              When will you primarily wear this fragrance?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleSelectOccasion("daily")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Everyday Royal Signature
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Effortlessly dignified for office, gatherings, and daily elegance.
                </p>
              </button>

              <button
                onClick={() => handleSelectOccasion("evening")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Weddings & Celebrations
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Opulent, long-lasting sillage for festive dinners and occasions.
                </p>
              </button>

              <button
                onClick={() => handleSelectOccasion("ceremonial")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Spiritual & Meditative
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Sacred sandalwood and incense notes for inner stillness.
                </p>
              </button>

              <button
                onClick={() => handleSelectOccasion("refresh")}
                className="p-5 border border-outline-variant/50 hover:border-primary bg-surface text-left group transition-all"
              >
                <span className="font-serif text-lg text-on-surface group-hover:text-primary block mb-1">
                  Summer Days & Travel
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Invigorating citrus, white tea, and refreshing crisp notes.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step === 4 && recommendedProduct && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-center bg-surface p-6 border border-outline-variant/30">
              <div className="w-36 h-44 bg-surface-container relative shrink-0 overflow-hidden">
                <Image
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 text-center sm:text-left space-y-2">
                <span className="bg-primary/10 text-primary text-[10px] uppercase tracking-[0.2em] font-semibold px-2.5 py-1">
                  Perfect Match • {recommendedProduct.category}
                </span>
                <h3 className="font-serif text-2xl text-on-surface">
                  {recommendedProduct.name}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                  {recommendedProduct.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1 justify-center sm:justify-start">
                  {recommendedProduct.primaryNotes.map((note) => (
                    <span
                      key={note}
                      className="bg-[#efeeeb] text-[10px] uppercase font-medium px-2 py-0.5 rounded-full text-on-surface-variant"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <div className="font-serif text-lg font-semibold text-primary pt-2">
                  {formatINR(recommendedProduct.defaultPrice)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  addItem(recommendedProduct, "50ml", 1);
                  onClose();
                }}
                className="py-3.5 bg-primary text-white text-xs uppercase tracking-widest font-medium hover:bg-on-primary-fixed-variant transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="py-3.5 bg-emerald-800 text-white text-xs uppercase tracking-widest font-medium hover:bg-emerald-900 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp (UPI/COD)</span>
              </button>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleReset}
                className="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 uppercase tracking-wider"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Diagnostic</span>
              </button>

              <Link
                href={`/product/${recommendedProduct.slug}`}
                onClick={onClose}
                className="text-xs text-primary font-medium hover:underline flex items-center gap-1 uppercase tracking-wider"
              >
                <span>View Full Olfactory Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
