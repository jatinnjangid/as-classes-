import { type ReactNode } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ChatBot } from "./ChatBot";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatBot />
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
        <a
          href="tel:+917014853551"
          className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-foreground border-r border-border hover:bg-secondary/60 transition-smooth"
        >
          <Phone className="h-4 w-4 text-accent" />
          Call Now
        </a>
        <a
          href="https://wa.me/917014853551?text=Hi%20AS%20Classes%2C%20I%27d%20like%20to%20enquire%20about%20courses%20and%20a%20free%20demo%20class."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-gradient-hero py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-smooth"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
