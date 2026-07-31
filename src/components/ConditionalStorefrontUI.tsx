"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import Chatbot from "@/components/Chatbot";
import CartDrawer from "@/components/CartDrawer";
import PageLoader from "@/components/PageLoader";
import MobileBottomNav from "@/components/MobileBottomNav";

export function ConditionalStorefrontUI({ type }: { type: "top" | "bottom" }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) return null;

  if (type === "top") {
    return (
      <>
        <PageLoader />
        <Header />
      </>
    );
  }

  return (
    <>
      <CartDrawer />
      <MusicPlayer />
      <Chatbot />
      <Footer />
      <MobileBottomNav />
    </>
  );
}
