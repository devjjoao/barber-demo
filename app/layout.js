import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Barbearia Prime | Experiência de Luxo em Cortes e Barboterapia",
  description:
    "Barbearia de alto padrão especializada em cortes masculinos modernos, barboterapia com toalha quente e visagismo. Viva uma experiência exclusiva.",
  keywords: [
    "Barbearia de Luxo",
    "Corte Masculino Premium",
    "Barboterapia",
    "Barba e Cabelo",
    "Visagismo Masculino",
    "Barbearia Prime",
    "Agendamento Barbearia",
  ],
  authors: [{ name: "Barbearia Prime" }],
  creator: "Barbearia Prime",
  publisher: "Barbearia Prime",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://barbeariaprime.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Barbearia Prime | Experiência de Luxo em Cortes e Barboterapia",
    description:
      "Descubra o padrão Prime: cortes refinados, ambiente climatizado com lounge & bar e atendimento impecável.",
    url: "https://barbeariaprime.com.br",
    siteName: "Barbearia Prime",
    images: [
      {
        url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Ambiente Exclusivo Barbearia Prime",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Barbearia Prime | Cortes e Barba de Alto Padrão",
    description:
      "A experiência definitiva em cuidados masculinos. Agende seu horário online em poucos segundos.",
    images: ["https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=630&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: "Barbearia Prime",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80",
    description: "Barbearia de alto padrão especializada em cortes masculinos e barboterapia.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua das Palmeiras, 123",
      addressLocality: "Teresina",
      addressRegion: "PI",
      postalCode: "64000-000",
      addressCountry: "BR",
    },
    telephone: "+5586999999999",
    openingHours: "Mo-Sa 09:00-20:00",
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "520",
    },
  };

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-neutral-100 font-sans antialiased selection:bg-gold/30 selection:text-gold-light">
        {children}
      </body>
    </html>
  );
}

