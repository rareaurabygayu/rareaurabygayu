import type { Metadata, Viewport } from "next";
import "./globals.css";
import TransitionProvider from "@/components/TransitionProvider";
import { CartProvider } from "@/context/CartContext";
import { ConditionalStorefrontUI } from "@/components/ConditionalStorefrontUI";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export const metadata: Metadata = {
  title: "Rare Aura | Premium Anti-Tarnish & Long-Lasting Jewelry",
  description: "Discover Rare Aura's exquisite collection of timeless, lightweight, and comfortable jewelry featuring signature anti-tarnish technology.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AnalyticsTracker />
        <CartProvider>
          <ConditionalStorefrontUI type="top" />
          <main style={{ flex: 1, width: "100%" }}>
            <TransitionProvider>
              {children}
            </TransitionProvider>
          </main>
          <ConditionalStorefrontUI type="bottom" />
        </CartProvider>
      </body>
    </html>
  );
}
