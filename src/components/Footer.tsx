import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/as-classes-logo.png";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-card/50">
      <div className="container mx-auto grid gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.4fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 transition-smooth hover:opacity-85">
            <img
              src={logoAsset}
              alt="AS Classes"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              AS <span className="text-gradient">Classes</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Focused coaching for Classes 5–12 in Jagatpura, Jaipur with personal mentorship, weekly tests, and doubt clearing.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-tight text-foreground">Explore</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground transition-smooth">Home</Link></li>
            <li><Link to="/courses" className="hover:text-foreground transition-smooth">Courses</Link></li>
            <li><Link to="/about" className="hover:text-foreground transition-smooth">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground transition-smooth">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-tight text-foreground">Account</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/auth" className="hover:text-foreground transition-smooth">Sign in</Link></li>
            <li>
              <Link to="/auth" search={{ mode: "signup" }} className="hover:text-foreground transition-smooth">
                Create account
              </Link>
            </li>
            <li><Link to="/dashboard" className="hover:text-foreground transition-smooth">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-tight text-foreground">Contact</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a href="mailto:ankursinghal0333@gmail.com" className="break-all hover:underline hover:text-foreground transition-smooth">
                ankursinghal0333@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href="tel:+917014853551" className="hover:underline hover:text-foreground transition-smooth">
                +91 7014853551
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href="tel:+918239276617" className="hover:underline hover:text-foreground transition-smooth">
                +91 8239276617
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 shrink-0 text-accent" />
              <a
                href="https://wa.me/917014853551?text=Hi%20AS%20Classes%2C%20I%27d%20like%20to%20enquire%20about%20courses%20and%20a%20free%20demo%20class."
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-foreground transition-smooth"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent mt-0.5" />
              <a
                href="https://maps.app.goo.gl/G69eqi71KHqjrbU87"
                target="_blank"
                rel="noopener noreferrer"
                className="leading-snug hover:underline hover:text-foreground transition-smooth"
              >
                8, Vivek Vihar, Near Bank of India, Jagatpura, Jaipur
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 py-5 px-4 text-center text-xs text-muted-foreground space-y-1 md:pr-20">
        <p>© {new Date().getFullYear()} AS Classes. All rights reserved.</p>
        <p className="text-muted-foreground/75">
          Created by{" "}
          <a
            href="https://jatinjangid.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-semibold hover:underline transition-smooth"
          >
            Jatin Jangid
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
