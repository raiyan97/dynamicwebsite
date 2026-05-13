import { Phone } from "lucide-react";

const WA_NUMBER = "916388719053";
const WA_MSG = encodeURIComponent("Hello M.R Digital Solutions, I want to discuss my project.");
const PHONE = "+916388719053";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-4">
      {/* CALL (top) */}
      <a
        href={`tel:${PHONE}`}
        aria-label="Call us"
        data-cursor="hover"
        className="group relative grid h-14 w-14 place-items-center rounded-full text-white transition-all duration-300 hover:scale-110 glass glow-border"
        style={{
          background: "var(--gradient-primary)",
          boxShadow: "0 10px 30px -5px oklch(0.66 0.21 264 / 0.6)",
        }}
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-60 animate-ping"
          style={{ background: "oklch(0.66 0.21 264 / 0.35)" }}
        />
        <Phone className="relative h-6 w-6 animate-pulse" />
      </a>

      {/* WHATSAPP (bottom) */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-cursor="hover"
        className="group relative grid h-14 w-14 place-items-center rounded-full text-white transition-all duration-300 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          boxShadow: "0 10px 30px -5px rgba(37, 211, 102, 0.6), 0 0 24px rgba(37, 211, 102, 0.35)",
        }}
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-60 animate-ping"
          style={{ background: "rgba(37, 211, 102, 0.35)" }}
        />
        {/* Official WhatsApp glyph */}
        <svg
          viewBox="0 0 32 32"
          aria-hidden
          className="relative h-7 w-7"
          fill="currentColor"
        >
          <path d="M19.11 17.27c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.07-.8.37c-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM16.05 5.33c-5.92 0-10.72 4.8-10.72 10.72 0 1.89.49 3.74 1.43 5.37L5 27l5.74-1.5a10.7 10.7 0 0 0 5.31 1.41h.01c5.91 0 10.72-4.8 10.72-10.72 0-2.86-1.11-5.55-3.14-7.58a10.66 10.66 0 0 0-7.59-3.14zm0 19.39h-.01a8.92 8.92 0 0 1-4.54-1.24l-.32-.19-3.4.89.91-3.31-.21-.34a8.93 8.93 0 0 1-1.37-4.78c0-4.93 4.01-8.94 8.94-8.94 2.39 0 4.63.93 6.32 2.62a8.88 8.88 0 0 1 2.62 6.33c0 4.93-4.01 8.94-8.94 8.94z" />
        </svg>
      </a>
    </div>
  );
}
