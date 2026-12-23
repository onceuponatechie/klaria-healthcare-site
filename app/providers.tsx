"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

export function Providers({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [queryClient] = useState(() => new QueryClient());

  return (
        <MotionConfig reducedMotion="user"><QueryClientProvider client={queryClient}>
          <div className="min-h-screen bg-background text-foreground">
            <SmoothScroll />
            <Navbar />
            <AnimatePresence mode="wait">
              <div key={pathname}>{children}</div>
            </AnimatePresence>
            <Footer />
            <WhatsAppFab />
          </div>
        </QueryClientProvider></MotionConfig>
  );
}