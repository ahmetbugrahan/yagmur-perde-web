import { Camera, Clock3, MapPin, MessageCircle, Phone, Ruler, Scissors, Sparkles } from "lucide-react";

import { CurtainAdvisor } from "@/components/advisor/curtain-advisor";
import { Hero } from "@/components/home/hero";
import { Reveal } from "@/components/motion/reveal";
import { ProductCategories } from "@/components/products/product-categories";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { whatsappUrl } from "@/lib/whatsapp";
import { galleryFilters, galleryProjects } from "@/src/data/gallery";
import { serviceSteps } from "@/src/data/home";
import { productCategories } from "@/src/data/products";
import { site } from "@/src/data/site";

const trustItems = [
  { icon: Ruler, title: "Yerinde ölçü", text: "Mekânınıza uygun doğru ölçülendirme" },
  { icon: Scissors, title: "Özenli dikim", text: "Kumaşa ve modele özel işçilik" },
  { icon: Sparkles, title: "Temiz uygulama", text: "Titiz montaj ve son kontrol" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="border-b border-line bg-surface" aria-label="Hizmet özellikleri">
        <div className="site-container grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {trustItems.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08} className="flex items-start gap-4 py-7 md:px-8 md:py-9 first:md:pl-0 last:md:pr-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-wine-soft text-wine">
                <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
              </span>
              <span>
                <strong className="block font-display text-xl font-medium text-ink">{title}</strong>
                <span className="mt-1 block text-sm leading-6 text-muted">{text}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="urunler" className="section-space scroll-mt-24">
        <div className="site-container">
          <Reveal className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Eviniz için seçkimiz</p>
              <h2 className="section-title mt-4">Her odaya zarif bir dokunuş</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-muted md:text-right">
              Işığı, dokuyu ve yaşam alışkanlıklarınızı birlikte değerlendiriyor; mekânınıza yakışan çözümü özenle hazırlıyoruz.
            </p>
          </Reveal>
          <ProductCategories products={productCategories} />
        </div>
      </section>

      <section id="uygulamalar" className="section-space scroll-mt-24 bg-surface">
        <div className="site-container">
          <Reveal className="mb-9 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Uygulamalarımız</p>
              <h2 className="section-title mt-4">Mekânlardan ilham alın</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-muted md:text-right">
              Tamamladığımız perde ve ev tekstili çalışmalarından seçilmiş detayları kategoriye göre inceleyin.
            </p>
          </Reveal>
          <ProjectGallery projects={galleryProjects} filters={galleryFilters} />
        </div>
      </section>

      <section id="surec" className="section-space scroll-mt-24 bg-wine text-cream">
        <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
          <Reveal className="lg:sticky lg:top-32">
            <p className="eyebrow text-cream/60">Nasıl çalışıyoruz?</p>
            <h2 className="section-title mt-4 text-cream">Fikirden son dokunuşa, yanınızdayız.</h2>
            <p className="mt-6 max-w-lg leading-7 text-cream/65">
              Seçim sürecini sadeleştiriyor, ölçüden uygulamaya kadar her ayrıntıyı aynı özenle ele alıyoruz.
            </p>
            <a href={whatsappUrl("Perde seçenekleri hakkında bilgi almak istiyorum.")} className="button button-light mt-8">
              WhatsApp’tan konuşalım
              <MessageCircle aria-hidden="true" size={18} />
            </a>
          </Reveal>

          <ol className="border-t border-cream/15">
            {serviceSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <li className="grid grid-cols-[3rem_1fr] gap-4 border-b border-cream/15 py-7 md:grid-cols-[4rem_1fr] md:py-9">
                  <span className="font-display text-2xl text-cream/35">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-medium md:text-3xl">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-cream/60 md:text-base md:leading-7">{step.description}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="asistan" className="section-space scroll-mt-24 overflow-hidden">
        <div className="site-container">
          <Reveal className="mb-10 max-w-3xl md:mb-12">
            <p className="eyebrow">Akıllı Perde Danışmanı</p>
            <h2 className="section-title mt-4">Tarzınıza yakışan perde uyumunu keşfedin.</h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted">Odanızın tonlarını ve ihtiyaçlarını seçin. İlk önerinizi saniyeler içinde hazırlayalım; kararınızı WhatsApp üzerinden birlikte netleştirelim.</p>
          </Reveal>
          <CurtainAdvisor />
        </div>
      </section>

      <section id="iletisim" className="pb-5 scroll-mt-24 md:pb-8">
        <div className="site-container">
          <Reveal className="rounded-[2rem] bg-ink px-6 py-12 text-center text-cream md:px-12 md:py-16">
            <p className="eyebrow text-cream/55">Birlikte güzelleştirelim</p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-medium tracking-[-0.02em] md:text-6xl">
              Eviniz için doğru seçimi birlikte yapalım.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-cream/60">
              Beğendiğiniz modeli veya odanızın fotoğrafını WhatsApp’tan gönderin, size uygun seçenekleri konuşalım.
            </p>
            <a href={whatsappUrl("Merhaba, perde ve çeyiz ürünleri hakkında bilgi almak istiyorum.")} className="button button-light mt-8">
              WhatsApp’tan bilgi alın
              <MessageCircle aria-hidden="true" size={18} />
            </a>
            <p className="mt-4 text-sm text-cream/60">{site.appointmentNote}</p>
            <div className="mx-auto mt-10 grid max-w-4xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
              <a href={site.mapUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-cream/15 bg-cream/5 p-4 transition hover:bg-cream/10">
                <MapPin aria-hidden="true" size={18} className="text-[#e9c9cb]" />
                <span className="mt-3 block text-xs font-bold uppercase tracking-[0.14em] text-cream/50">Adres</span>
                <span className="mt-1 block text-sm leading-5 text-cream/80">{site.address}<br />{site.addressNote}</span>
              </a>
              <a href={`tel:${site.phoneNumber}`} className="rounded-2xl border border-cream/15 bg-cream/5 p-4 transition hover:bg-cream/10">
                <Phone aria-hidden="true" size={18} className="text-[#e9c9cb]" />
                <span className="mt-3 block text-xs font-bold uppercase tracking-[0.14em] text-cream/50">Telefon</span>
                <span className="mt-1 block text-sm leading-5 text-cream/80">{site.phoneDisplay}</span>
              </a>
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-4">
                <Clock3 aria-hidden="true" size={18} className="text-[#e9c9cb]" />
                <span className="mt-3 block text-xs font-bold uppercase tracking-[0.14em] text-cream/50">Çalışma saati</span>
                <span className="mt-1 block text-sm leading-5 text-cream/80">{site.openingHours}</span>
              </div>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-cream/15 bg-cream/5 p-4 transition hover:bg-cream/10">
                <Camera aria-hidden="true" size={18} className="text-[#e9c9cb]" />
                <span className="mt-3 block text-xs font-bold uppercase tracking-[0.14em] text-cream/50">Instagram</span>
                <span className="mt-1 block text-sm leading-5 text-cream/80">{site.instagramHandle}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
