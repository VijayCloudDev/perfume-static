"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl, OrderItemPayload, CustomerShippingInfo } from "@/config/site";

interface WhatsAppOrderButtonProps {
  orderId?: string;
  items: OrderItemPayload[];
  shipping?: CustomerShippingInfo;
  subtotal: number;
  className?: string;
  buttonText?: string;
  onBeforeOrder?: () => boolean; // return false to cancel
}

export const WhatsAppOrderButton: React.FC<WhatsAppOrderButtonProps> = ({
  orderId,
  items,
  shipping,
  subtotal,
  className = "",
  buttonText = "Order via WhatsApp",
  onBeforeOrder,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBeforeOrder && !onBeforeOrder()) {
      return;
    }

    const finalOrderId = orderId || `SRD-${Math.floor(10000 + Math.random() * 90000)}`;
    const finalShipping: CustomerShippingInfo = shipping || {
      firstName: "Direct",
      lastName: "Customer",
      email: "Via WhatsApp",
      phone: "Direct WhatsApp Message",
      address: "Will share delivery location and PIN code in chat",
      city: "India",
      postalCode: "",
      country: "India",
      notes: "Direct WhatsApp Order",
    };

    const message = buildWhatsAppOrderMessage(finalOrderId, items, finalShipping, subtotal, 0);
    const url = getWhatsAppOrderUrl(message);
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center justify-center gap-2 transition-all duration-300 ${className}`}
    >
      <MessageCircle className="w-4 h-4 fill-current/20" />
      <span>{buttonText}</span>
    </button>
  );
};
