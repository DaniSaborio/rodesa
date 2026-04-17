import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rodesa - Tapicería en San Carlos, Costa Rica",
  description: "Servicios profesionales de tapizado de muebles y asientos de motos. Ubicados en San Martín de Venecia, Alajuela. ¡Tu mueble merece lo mejor!",
  keywords: "tapicería, tapizado, muebles, sillones, sillas, bancos, asientos de moto, San Carlos, Alajuela, Costa Rica",
  openGraph: {
    title: "Rodesa - Tapicería Profesional",
    description: "Servicios de tapizado de muebles y vehículos en San Carlos, Costa Rica",
    url: "https://rodesa.cr",
    siteName: "Rodesa",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rodesa Tapicería",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodesa - Tapicería Profesional",
    description: "Servicios de tapizado de muebles y vehículos en San Carlos, Costa Rica",
    images: ["/og-image.jpg"],
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://rodesa.cr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Rodesa",
              image: "https://rodesa.cr/og-image.jpg",
              description: "Servicios profesionales de tapizado de muebles y asientos de motos",
              address: {
                "@type": "PostalAddress",
                streetAddress: "San Martín de Venecia",
                addressLocality: "San Carlos",
                addressRegion: "Alajuela",
                postalCode: "",
                addressCountry: "CR",
              },
              telephone: "",
              url: "https://rodesa.cr",
              priceRange: "$$",
              areaServed: ["San Carlos", "Alajuela", "Costa Rica"],
              serviceType: ["Tapizado de muebles", "Tapizado de asientos de vehículos"],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-transparent text-slate-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
