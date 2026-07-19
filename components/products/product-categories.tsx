import { MessageCircle } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { assetPath } from "@/lib/asset-path";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ProductCategory } from "@/src/data/products";

type ProductCategoriesProps = {
  products: readonly ProductCategory[];
};

const cardSizes = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
] as const;

export function ProductCategories({ products }: ProductCategoriesProps) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-6">
      {products.map((product, index) => (
        <Reveal key={product.id} delay={index * 0.06} className={cardSizes[index] ?? "md:col-span-4"}>
          <article className="group flex h-full min-h-[31rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface">
            <div className="relative min-h-[20rem] flex-1 overflow-hidden">
              <Image
                src={assetPath(product.image)}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                style={{ objectPosition: product.imagePosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-wine backdrop-blur-sm">
                {product.label}
              </span>
            </div>
            <div className="p-6 md:p-7">
              <h3 className="font-display text-3xl font-medium text-ink">{product.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{product.description}</p>
              <a
                href={whatsappUrl(product.whatsappMessage)}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-wine underline-offset-4 transition hover:underline"
                aria-label={`${product.title} için WhatsApp'tan bilgi alın`}
              >
                <MessageCircle aria-hidden="true" size={18} strokeWidth={1.7} />
                WhatsApp’tan bilgi alın
              </a>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
