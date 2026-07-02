import type { Metadata } from "next";
import { Bricolage_Grotesque, Grand_Hotel, Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-grand-hotel",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

// Fonte da marca (arquivo em app/fonts/Lumiare.otf)
const lumiare = localFont({
  src: "./fonts/Lumiare.otf",
  variable: "--font-lumiare",
  display: "swap",
});

export const metadata: Metadata = {
  // [PLACEHOLDER] domínio definitivo entra na fase de lançamento
  metadataBase: new URL("https://bakedocecafe.com.br"),
  title: "Bake Doce Café — A 1ª loja de cookies de Castro/PR",
  description:
    "Cookies recheados com casquinha crocante e coração cremoso, brownies, tortas e cafés especiais. Rua Javert Madureira, 627 — Vila Rio Branco, Castro/PR.",
  openGraph: {
    title: "Bake Doce Café — A 1ª loja de cookies de Castro/PR",
    description:
      "Cookies recheados, brownies, tortas e cafés especiais em Castro/PR. Vem partir um cookie com a gente.",
    images: ["/cookie/poster-open.webp"],
    locale: "pt_BR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Bake Doce Café",
  image: "https://bakedocecafe.com.br/cookie/poster-open.webp",
  servesCuisine: "Cookies, doces e cafés especiais",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Javert Madureira, 627 — Vila Rio Branco",
    addressLocality: "Castro",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "13:30",
      closes: "18:00",
    },
  ],
  sameAs: ["https://instagram.com/bake.docecafe"],
  hasMenu: "https://bake-doce-cafe1.goomer.app",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${bricolage.variable} ${grandHotel.variable} ${figtree.variable} ${lumiare.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <Cursor />
        <Preloader />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
