import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["cyrillic", "latin"],
  display: "swap",
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurelia-dental.example"),
  title: {
    default: "Aurelia Dental | Современная стоматология нового поколения",
    template: "%s | Aurelia Dental"
  },
  description:
    "Премиальная частная стоматологическая клиника: цифровая диагностика, безболезненное лечение, имплантация, виниры, эстетика улыбки и детская стоматология.",
  keywords: [
    "стоматология",
    "премиальная стоматология",
    "имплантация зубов",
    "виниры",
    "отбеливание",
    "лечение кариеса",
    "стоматологическая клиника"
  ],
  authors: [{ name: "Aurelia Dental" }],
  creator: "Aurelia Dental",
  openGraph: {
    title: "Aurelia Dental | Стоматология нового поколения",
    description:
      "Точная диагностика, бережное лечение и эстетика улыбки в клинике мирового уровня.",
    url: "https://aurelia-dental.example",
    siteName: "Aurelia Dental",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/hero-smile.png",
        width: 1792,
        height: 1024,
        alt: "Улыбающаяся пациентка в современной стоматологической клинике"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurelia Dental",
    description: "Современная стоматология нового поколения.",
    images: ["/images/hero-smile.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
