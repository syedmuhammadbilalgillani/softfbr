import Footer from "@/components/footer";
import Header from "@/components/header";
import WhatsAppButton from "@/components/whatsapp-button";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const socialImage = "/fbr-digital-invoicing-office.webp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.title} | ${SITE.name}`,
  description: SITE.description,
  alternates: { canonical: "/" },
  // Google Search Console ownership proof; removing it un-verifies the property.
  verification: { google: "cuxY64PBP7w2ULp4IWaL_AHAHuSWyshPQJPZYZF_na4" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [socialImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} scroll-smooth`}>
      <body id="top" className="antialiased" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
