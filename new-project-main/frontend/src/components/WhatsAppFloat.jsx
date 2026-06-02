import { MessageCircle } from "lucide-react";
import { SCHOOL } from "../data/school";

export const WhatsAppFloat = () => (
  <a
    data-testid="whatsapp-float"
    href={`https://wa.me/${SCHOOL.whatsapp}`}
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-20 right-4 lg:right-6 z-40 h-14 w-14 rounded-full bg-[#25D366] grid place-items-center pulse-ring shadow-lg hover:scale-110 transition-transform"
    aria-label="WhatsApp"
  >
    <MessageCircle className="text-stone-900" />
  </a>
);
