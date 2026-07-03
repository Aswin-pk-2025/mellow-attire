import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";
  const href = `https://wa.me/${number}?text=${encodeURIComponent(
    "Hello Mellow Attire, I have a question about your collection.",
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-forest text-white shadow-lift transition-transform duration-300 ease-luxe hover:scale-105"
    >
      <MessageCircle size={24} />
    </a>
  );
}
