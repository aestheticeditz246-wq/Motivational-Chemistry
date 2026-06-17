import { Phone } from "lucide-react";

export function CallButton() {
  return (
    <a
      href="tel:+918340702727"
      data-testid="link-call-float"
      className="fixed bottom-[156px] right-6 z-[9999] w-14 h-14 bg-saffron text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl group"
      aria-label="Call us now"
      title="Call us now"
    >
      <Phone className="w-7 h-7 relative z-10" strokeWidth={2.5} />

      <div className="absolute right-full mr-4 bg-white text-midnight font-accent text-sm px-3 py-1.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Call: 083407 02727
        <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white rotate-45 -translate-y-1/2"></div>
      </div>
    </a>
  );
}
