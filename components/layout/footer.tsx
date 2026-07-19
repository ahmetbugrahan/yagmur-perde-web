import { Camera, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { navigation, site } from "@/src/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream py-10 md:py-14">
      <div className="site-container grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-3xl font-semibold text-wine">{site.shortName}</p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">Elazığ’da perde, ev tekstili ve çeyiz ürünlerinde ölçü, dikim ve uygulama hizmeti.</p>
        </div>
        <nav className="flex flex-col gap-3 text-sm font-semibold text-muted" aria-label="Alt menü">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="hover:text-wine">{item.label}</Link>)}
        </nav>
        <div className="space-y-3 text-sm text-muted">
          <a className="flex items-start gap-2 hover:text-wine" href={site.mapUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-wine" /> <span>{site.address}<br />{site.addressNote}</span></a>
          <a className="flex items-center gap-2 hover:text-wine" href={whatsappUrl("Merhaba, bilgi almak istiyorum.")}><MessageCircle aria-hidden="true" size={17} className="text-wine" /> {site.whatsappDisplay}</a>
          <a className="flex items-center gap-2 hover:text-wine" href={`tel:${site.phoneNumber}`}><Phone aria-hidden="true" size={17} className="text-wine" /> {site.phoneDisplay}</a>
          <p className="flex items-center gap-2"><Clock3 aria-hidden="true" size={17} className="text-wine" /> {site.openingHours}</p>
          <a className="flex items-center gap-2 hover:text-wine" href={site.instagramUrl} target="_blank" rel="noreferrer"><Camera aria-hidden="true" size={17} className="text-wine" /> {site.instagramHandle}</a>
        </div>
      </div>
      <div className="site-container mt-10 border-t border-line pt-5 text-xs text-muted">© {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.</div>
    </footer>
  );
}
