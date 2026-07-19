"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navigation } from "@/src/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
      >
        {open ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[4.75rem] flex h-[calc(100dvh-4.75rem)] flex-col bg-cream px-4 pb-6 pt-8"
          >
            <nav className="flex flex-col" aria-label="Mobil menü">
              {navigation.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-5 font-display text-3xl text-ink"
                >
                  {item.label}
                  <span className="font-sans text-xs text-muted">0{index + 1}</span>
                </Link>
              ))}
            </nav>
            <a href={whatsappUrl("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.")} className="button button-primary mt-auto w-full">
              <MessageCircle aria-hidden="true" size={18} />
              WhatsApp’tan ulaşın
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
