import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { MobileMenu } from "@/components/layout/mobile-menu";
import { navigation, site } from "@/src/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/92 backdrop-blur-xl">
      <div className="site-container flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} ana sayfa`}>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-wine font-display text-xl italic text-cream">Y</span>
          <span className="leading-none">
            <span className="block font-display text-[1.45rem] font-semibold tracking-[-0.02em] text-wine">{site.shortName}</span>
            <span className="mt-0.5 block text-[0.57rem] font-bold uppercase tracking-[0.22em] text-muted">{site.descriptor}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Ana menü">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-muted transition-colors hover:text-wine">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href={whatsappUrl("Merhaba, ürünleriniz hakkında bilgi almak istiyorum.")} className="button button-primary">
            <MessageCircle aria-hidden="true" size={17} />
            WhatsApp
          </a>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
