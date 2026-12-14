import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} — Comparatifs valises OBD2 et entretien auto`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.tagline,
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#FAFAFA] text-zinc-900 antialiased">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>
        <Footer />
        {/* Affiliate Pulse Tracker avec exclusion propriétaire */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                  if (window.location.search) {
                    var p = new URLSearchParams(window.location.search);
                    if (p.get('admin') === 'true' || p.get('ignore') === '1' || p.get('ignore_tracker') === 'true') {
                      localStorage.setItem('outcliq_ignore', 'true');
                    } else if (p.get('admin') === 'false' || p.get('ignore') === '0') {
                      localStorage.removeItem('outcliq_ignore');
                    }
                  }
                  if (isLocal || localStorage.getItem('outcliq_ignore') === 'true' || localStorage.getItem('ignore_tracker') === 'true' || localStorage.getItem('admin') === 'true') {
                    return;
                  }
                  var s = document.createElement('script');
                  s.defer = true;
                  s.src = "${process.env.NEXT_PUBLIC_TRACKER_URL || "https://affiliate-tracker-nacoachings-projects.vercel.app"}/tracker.js";
                  s.setAttribute('data-site', 'verifmoteur.com');
                  document.head.appendChild(s);
                } catch (e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
