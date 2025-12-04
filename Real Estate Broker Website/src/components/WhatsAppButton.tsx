import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const whatsappNumber = '1234567890'; // Replace with actual WhatsApp number
  const message = 'Hi, I would like to inquire about your properties.';

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-lg hover:bg-[#1fb855] transition-all hover:scale-110 z-50"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
    </a>
  );
}