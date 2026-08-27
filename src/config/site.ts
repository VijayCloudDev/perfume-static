export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  whatsappNumber: string;
  displayWhatsappNumber: string;
  email: string;
  currency: {
    symbol: string;
    code: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "SREEDHA",
  tagline: "The Essence of Indian Haute Parfumerie",
  description: "Artisanal luxury fragrances distilled from pure Mysore Sandalwood, Kannauj Roses, Assam Oud, and Kashmir Saffron.",
  url: "https://sreedhafragrances.in",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "916282141464",
  displayWhatsappNumber: "+91 62821 41464",
  email: "namaste@sreedhafragrances.in",
  currency: {
    symbol: "₹",
    code: "INR",
  },
};

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi NCR",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
  "Chandigarh"
];

export interface OrderItemPayload {
  name: string;
  size: string;
  quantity: number;
  price: number;
}

export interface CustomerShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  notes?: string;
  paymentMethod?: string;
}

export function formatINR(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

/**
 * Builds a formatted WhatsApp order text for Indian customers
 */
export function buildWhatsAppOrderMessage(
  orderId: string,
  items: OrderItemPayload[],
  shipping: CustomerShippingInfo,
  subtotal: number,
  shippingCost: number = 0
): string {
  const total = subtotal + shippingCost;
  const dateStr = new Date().toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  let message = `👑 *NEW ORDER - SREEDHA LUXURY FRAGRANCES (INDIA)* 👑\n`;
  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `🧾 *Order Ref:* #${orderId}\n`;
  message += `📅 *Date & Time:* ${dateStr}\n\n`;

  message += `🛍️ *PRODUCTS ORDERED:*\n`;
  items.forEach((item, index) => {
    message += `${index + 1}. *${item.name}* (${item.size})\n`;
    message += `   Qty: ${item.quantity} × ${formatINR(item.price)} = *${formatINR(item.quantity * item.price)}*\n`;
  });

  message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `💰 *Subtotal:* ${formatINR(subtotal)}\n`;
  message += `🚚 *Delivery:* ${shippingCost === 0 ? "FREE (Pan-India Express)" : formatINR(shippingCost)}\n`;
  message += `💎 *TOTAL PAYABLE:* *${formatINR(total)}*\n\n`;

  message += `📦 *CUSTOMER & DISPATCH DETAILS:*\n`;
  message += `👤 *Name:* ${shipping.firstName} ${shipping.lastName}\n`;
  message += `📞 *WhatsApp / Mobile:* ${shipping.phone}\n`;
  message += `📧 *Email:* ${shipping.email}\n`;
  message += `📍 *House/Street:* ${shipping.address}${shipping.apartment ? `, ${shipping.apartment}` : ""}\n`;
  message += `🏙️ *City & State:* ${shipping.city}${shipping.state ? `, ${shipping.state}` : ""}\n`;
  message += `📮 *PIN Code:* ${shipping.postalCode}\n`;
  message += `🇮🇳 *Country:* ${shipping.country || "India"}\n`;

  if (shipping.paymentMethod) {
    message += `💳 *Payment Mode:* ${shipping.paymentMethod}\n`;
  }

  if (shipping.notes && shipping.notes.trim() !== "") {
    message += `📝 *Gifting / Gate Notes:* ${shipping.notes.trim()}\n`;
  }

  message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `Please share UPI (GPay/PhonePe/Paytm) details or COD confirmation. Dhanyavaad! 🙏`;

  return message;
}

export function getWhatsAppOrderUrl(message: string, overridePhone?: string): string {
  const phone = overridePhone || siteConfig.whatsappNumber;
  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
}
