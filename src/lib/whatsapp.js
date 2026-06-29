// Centralised WhatsApp business number for ordering.
// Replace with the real business number (country code, no + or spaces), e.g. "919876543210"
export const WHATSAPP_NUMBER = "917569162287";

export function buildWhatsAppLink({ productName, price, size, quantity, note }) {
  const lines = [
    `Hi Marina! I'd like to order:`,
    `• Product: ${productName}`,
    price ? `• Price: ${price}` : null,
    size ? `• Size: ${size}` : null,
    `• Quantity: ${quantity || 1}`,
    note ? `• Note: ${note}` : null,
  ].filter(Boolean);

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
