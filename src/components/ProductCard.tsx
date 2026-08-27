"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, MessageCircle, Check } from "lucide-react";
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl, formatINR } from "@/config/site";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<"50ml" | "100ml">("50ml");
  const [addedAnimation, setAddedAnimation] = useState(false);

  const currentVariant =
    product.variants.find((v) => v.size === selectedSize) || product.variants[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, selectedSize, 1);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleDirectWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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
        phone: "Direct WhatsApp Order",
        address: "Will share delivery location & PIN code in chat",
        city: "India",
        postalCode: "",
        country: "India",
        notes: `Quick 1-Click Order for ${product.name}`,
      },
      currentVariant.price,
      0
    );

    window.open(getWhatsAppOrderUrl(message), "_blank");
  };

  return (
    <div className="group flex flex-col bg-surface">
      {/* Product Image Container */}
      <Link
        href={`/product/${product.slug}`}
        className="block aspect-[4/5] bg-surface-container-low mb-5 img-zoom-container relative cursor-pointer"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />

        {/* Category Pill Overline */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-[#faf9f6]/90 backdrop-blur-sm text-[10px] uppercase font-sans font-bold tracking-[0.2em] px-2.5 py-1 text-on-surface">
            {product.category}
          </span>
        </div>

        {/* Quick Action Overlay on Desktop Hover */}
        <div className="absolute inset-x-4 bottom-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col gap-2">
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-[#1a1c1a]/90 hover:bg-[#1a1c1a] text-white text-[11px] uppercase tracking-[0.2em] font-medium backdrop-blur-sm flex items-center justify-center gap-2 transition-all shadow-md"
          >
            {addedAnimation ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag • {formatINR(currentVariant.price)}</span>
              </>
            )}
          </button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="text-center flex flex-col flex-grow items-center">
        {/* Title */}
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="font-serif text-lg md:text-xl text-on-surface group-hover:text-primary transition-colors mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-on-surface-variant mb-3 font-sans tracking-wide">
          {product.subtitle}
        </p>

        {/* Note Chips */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-4">
          {product.primaryNotes.map((note) => (
            <span
              key={note}
              className="bg-[#efeeeb] text-[11px] font-sans font-medium text-on-surface-variant px-3 py-0.5 rounded-full tracking-wider uppercase"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Size Selection Toggle */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {product.variants.map((v) => (
            <button
              key={v.size}
              onClick={() => setSelectedSize(v.size)}
              className={`text-[11px] uppercase font-sans font-medium px-2.5 py-1 transition-all ${
                selectedSize === v.size
                  ? "bg-primary text-white"
                  : "bg-surface-container text-on-surface-variant hover:bg-surface-dim"
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>

        {/* Price & Mobile WhatsApp Button */}
        <div className="mt-auto w-full pt-2 flex flex-col items-center gap-2">
          <span className="font-sans text-base font-semibold text-on-surface">
            {formatINR(currentVariant.price)}
          </span>

          <div className="flex items-center justify-center gap-2 w-full pt-1">
            <button
              onClick={handleAddToCart}
              className="flex-1 md:hidden py-2.5 bg-primary text-white text-[11px] uppercase tracking-widest font-medium"
            >
              {addedAnimation ? "Added" : "Add to Bag"}
            </button>
            <button
              onClick={handleDirectWhatsAppOrder}
              className="py-2 px-3 border border-emerald-700 text-emerald-800 hover:bg-emerald-800 hover:text-white text-[11px] uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
              title="Order on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
