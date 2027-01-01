import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import logoAsset from "../assets/as-classes-logo.png";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-gradient-hero px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow transition-smooth hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Try again
          </button>
          <a href="/" className="rounded-md border border-input px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AS Classes — Coaching in Jagatpura, Jaipur" },
      {
        name: "description",
        content:
          "AS Classes by Ankur Singhal in Jagatpura, Jaipur offers coaching in Maths, Physics, Chemistry, Biology, English and Coding for Classes 5–12 with weekly tests and doubt clearing.",
      },
      { name: "robots", content: "index, follow" },
      { name: "geo.region", content: "IN-RJ" },
      { name: "geo.placename", content: "Jagatpura, Jaipur" },
      { name: "author", content: "AS Classes" },
      { property: "og:site_name", content: "AS Classes" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: "AS Classes — Coaching in Jagatpura, Jaipur" },
      {
        property: "og:description",
        content:
          "Coaching in Jagatpura, Jaipur for Classes 5–12 in Maths, Science, English and Coding with weekly tests and doubt clearing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "AS Classes — Coaching in Jagatpura, Jaipur" },
      {
        name: "twitter:description",
        content:
          "Coaching in Jagatpura, Jaipur for Classes 5–12 in Maths, Science, English and Coding with weekly tests and doubt clearing.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoAsset, type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["EducationalOrganization", "LocalBusiness"],
              name: "AS Classes",
              alternateName: "AS Classes By Ankur Singhal",
              url: "https://asclasses.com",
              description:
                "Coaching institute in Jagatpura, Jaipur offering Classes 5–12 courses in Mathematics, Physics, Chemistry, Biology, English, and Coding for Kids with weekly tests and doubt clearing.",
              founder: {
                "@type": "Person",
                name: "Ankur Singhal",
                jobTitle: "Founder & Director",
              },
              email: "ankursinghal0333@gmail.com",
              telephone: "+91-7014853551",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-7014853551",
                  contactType: "admissions",
                  areaServed: "IN",
                  availableLanguage: ["English", "Hindi"],
                },
                {
                  "@type": "ContactPoint",
                  telephone: "+91-8239276617",
                  contactType: "customer support",
                  areaServed: "IN",
                  availableLanguage: ["English", "Hindi"],
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "8, Vivek Vihar, Near Bank of India, Jagatpura",
                addressLocality: "Jaipur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
              areaServed: {
                "@type": "City",
                name: "Jaipur",
              },
              hasMap: "https://maps.app.goo.gl/G69eqi71KHqjrbU87",
              knowsAbout: [
                "Mathematics",
                "Physics",
                "Chemistry",
                "Biology",
                "English",
                "Coding for Kids",
                "JEE Foundation",
                "NEET Foundation",
              ],
            }),
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <SonnerToaster />
    </QueryClientProvider>
  );
}
