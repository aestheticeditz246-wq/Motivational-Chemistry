import { SiInstagram } from "react-icons/si";

export function InstagramButton() {
  return (
    <a
      href="https://www.instagram.com/avinashkr1313"
      target="_blank"
      rel="noopener noreferrer"
      data-testid="link-instagram-float"
      className="fixed bottom-[88px] right-6 z-[9999] w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-xl group"
      style={{
        background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      }}
      aria-label="Follow us on Instagram"
      title="Follow us on Instagram"
    >
      <SiInstagram className="w-8 h-8 text-white relative z-10" />

      <div className="absolute right-full mr-4 bg-white text-midnight font-accent text-sm px-3 py-1.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Follow on Instagram
        <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white rotate-45 -translate-y-1/2"></div>
      </div>
    </a>
  );
}
