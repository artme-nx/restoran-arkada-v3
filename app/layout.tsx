import type { Metadata } from "next";
import { Spectral, Public_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Restoran Arkada — Biograd na Moru | Riva, riba i pogled na more",
  description:
    "Restoran Arkada u Biogradu na Moru, na Šetalištu Dražice 3 uz more. Svježa jadranska riba, plodovi mora, riblje i mesne plate s gradela. Ocjena 4,6/5 na Googleu (842 recenzije). Uto–ned 10:00–23:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${spectral.variable} ${publicSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Restoran Arkada",
              description:
                "Obiteljski restoran uz more na Šetalištu Dražice u Biogradu na Moru. Svježa jadranska riba, plodovi mora, riblje i mesne plate s gradela.",
              servesCuisine: ["Mediteranska", "Riba i plodovi mora", "Dalmatinska", "Roštilj"],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Šetalište Dražice 3",
                addressLocality: "Biograd na Moru",
                postalCode: "23210",
                addressRegion: "Zadarska županija",
                addressCountry: "HR",
              },
              telephone: "+38598757394",
              url: "https://artme-nx.github.io/restoran-arkada-v3/",
              priceRange: "€€",
              acceptsReservations: "True",
              openingHours: "Tu-Su 10:00-23:00",
            }),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
