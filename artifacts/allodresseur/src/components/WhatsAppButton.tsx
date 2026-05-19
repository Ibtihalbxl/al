import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "212600000000";
const WHATSAPP_MESSAGE = "Bonjour AlloDresseur ! Je souhaite en savoir plus sur vos services d'éducation canine.";

export function WhatsAppButton() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20bc5a] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 group"
      aria-label="Nous contacter sur WhatsApp"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span className="text-sm font-semibold hidden sm:block max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-300 whitespace-nowrap">
        Discutons sur WhatsApp
      </span>
    </a>
  );
}
