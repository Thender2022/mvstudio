import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

/* ---------- Fonts ---------- */

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

/* ---------- Metadata ---------- */

const siteDescription =
  "Mila V. Studio is an independent digital development studio helping businesses connect with customers, simplify operations, and grow through thoughtfully designed websites and digital solutions.";

export const metadata: Metadata = {
  title: {
    default: "Mila V. Studio | Digital Development Studio",
    template: "%s — Mila V. Studio",
  },
  description: siteDescription,
  metadataBase: new URL("https://milav.studio"),
  openGraph: {
    title: "Mila V. Studio | Digital Development Studio",
    description: siteDescription,
    url: "https://milav.studio",
    siteName: "Mila V. Studio",
    type: "website",
    locale: "en_US",
  },
};

/* ---------- Root layout ---------- */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Nav />

        <div className="flex-1">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}