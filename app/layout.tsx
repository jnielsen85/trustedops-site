import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./tokens.css";
import "react-international-phone/style.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "TrustedOps — Better Talent Economics",
    template: "%s — TrustedOps",
  },
  description: "TrustedOps helps you build and run high-leverage offshore teams with a managed operations backbone.",
  metadataBase: new URL("https://trustedops.team"),
  openGraph: {
    title: "TrustedOps — Better Talent Economics",
    description: "Build and run high-leverage offshore teams with a managed operations backbone.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className={inter.className}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
