import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "@/app/globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://no-onions.vercel.app"),
  title: {
    default: "No Onions | Premium Plain T-Shirts UK",
    template: "%s | No Onions",
  },
  description:
    "Premium plain T-shirts designed for everyday life. Refined fit, substantial cotton, no visible logo.",
  keywords: [
    "premium white t shirt",
    "plain white t shirt UK",
    "heavyweight cotton t shirt",
    "minimal t shirt brand",
    "premium basics UK",
    "minimalist clothing brand",
    "luxury basics",
    "refined essentials",
  ],
  openGraph: {
    title: "The T-Shirt You'll Wear Most.",
    description: "Premium plain T-shirts designed for everyday life.",
    images: ["/brand/no-onions-mark-solid.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
