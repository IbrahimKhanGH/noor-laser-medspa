import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noor Laser Medspa — Richardson, TX | Boutique Aesthetic Studio",
  description:
    "Advanced laser, skin and body treatments delivered with quiet luxury in Richardson, Texas. Boutique medspa care, licensed clinicians, refined results.",
  openGraph: {
    title: "Noor Laser Medspa",
    description: "Boutique aesthetic studio in Richardson, Texas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-ivory font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
