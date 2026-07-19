import { ArrowDown, MessageCircle } from "lucide-react";
import Link from "next/link";

import { HeroParallax } from "@/components/motion/hero-parallax";
import { whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="bg-cream px-2 pb-2 md:px-4 md:pb-4">
      <div className="relative min-h-[calc(100svh-5.25rem)] overflow-hidden rounded-[1.5rem] bg-wine md:min-h-[calc(100svh-5.75rem)] md:rounded-[2rem]">
        <HeroParallax />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/50 to-ink/10 md:via-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent md:hidden" />

        <div className="site-container relative z-10 flex min-h-[calc(100svh-5.25rem)] items-end py-10 md:min-h-[calc(100svh-5.75rem)] md:items-center md:py-16">
          <div className="max-w-2xl text-cream">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-cream/70">
              <span className="h-px w-8 bg-cream/50" /> Elazığ’da özenli dokunuşlar
            </p>
            <h1 className="font-display text-[clamp(3.4rem,9vw,7.25rem)] leading-[0.86] font-medium tracking-[-0.05em]">
              Evinize yakışan <span className="italic text-[#e9c9cb]">zarafet.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-cream/75 md:text-lg md:leading-8">
              Perde ve ev tekstilinde doğru kumaşı, rengi ve işçiliği bir araya getiriyor; yaşam alanlarınıza sıcak bir karakter kazandırıyoruz.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl("Merhaba, evim için perde seçenekleri hakkında bilgi almak istiyorum.")} className="button button-light">
                <MessageCircle aria-hidden="true" size={18} /> WhatsApp’tan bilgi alın
              </a>
              <Link href="#urunler" className="button border border-cream/35 bg-cream/5 text-cream backdrop-blur-sm hover:bg-cream/10">
                Ürünleri keşfedin <ArrowDown aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream/60 xl:flex">
          <span className="h-px w-12 bg-cream/35" /> Ölçü · dikim · uygulama
        </div>
      </div>
    </section>
  );
}
