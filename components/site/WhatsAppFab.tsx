"use client";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

// No verified phone number is available for this fictional brand. Keep the
// unobtrusive support affordance, but route it to the in-site visit planner.
export function WhatsAppFab() {
  return (
    <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} whileHover={{scale:1.06}} whileTap={{scale:0.94}} className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <Link href="/contact" className="grid place-items-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary text-primary-foreground shadow-float ring-4 ring-white/40" aria-label="Plan a visit or find help"><MessageCircle className="w-7 h-7"/></Link>
    </motion.div>
  );
}
