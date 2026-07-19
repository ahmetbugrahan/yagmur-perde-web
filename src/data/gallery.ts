import type { ProductCategory } from "@/src/data/products";

export type GalleryCategory = ProductCategory["id"];

export type GalleryProject = {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  location: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export const galleryFilters = [
  { id: "all", label: "Tümü" },
  { id: "tul-fon", label: "Tül ve fon" },
  { id: "stor-zebra", label: "Stor ve zebra" },
  { id: "nevresim", label: "Nevresim" },
  { id: "piko", label: "Piko" },
  { id: "ceyiz", label: "Çeyiz" },
] as const;

export const galleryProjects: readonly GalleryProject[] = [
  {
    id: "salon-tul-fon-1",
    title: "Temsili: Tül ve fon perde",
    category: "tul-fon",
    categoryLabel: "Tül ve fon perde",
    location: "Temsili görsel",
    image: "/images/generated/temsil-salon-perde.png",
    imageAlt: "Geniş salon penceresinde krem tül ve bordo fon perde uygulaması",
  },
  {
    id: "zebra-perde-1",
    title: "Temsili: Stor ve zebra perde",
    category: "stor-zebra",
    categoryLabel: "Stor ve zebra perde",
    location: "Temsili görsel",
    image: "/images/generated/temsil-zebra-perde.png",
    imageAlt: "Aydınlık odada krem zebra perde uygulaması",
  },
  {
    id: "nevresim-1",
    title: "Temsili: Nevresim",
    category: "nevresim",
    categoryLabel: "Nevresim",
    location: "Temsili görsel",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Krem nevresim ve bordo dikiş detayları",
    imagePosition: "center 30%",
  },
  {
    id: "piko-1",
    title: "Temsili: Piko",
    category: "piko",
    categoryLabel: "Piko",
    location: "Temsili görsel",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Yatak üzerinde bordo dokulu piko örtü detayı",
    imagePosition: "center 82%",
  },
  {
    id: "ceyiz-1",
    title: "Temsili: Çeyiz ürünleri",
    category: "ceyiz",
    categoryLabel: "Çeyiz ürünleri",
    location: "Temsili görsel",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Krem ve bordo tonlarında uyumlu çeyiz tekstili",
    imagePosition: "left 50%",
  },
  {
    id: "salon-tul-fon-2",
    title: "Temsili: Fon perde",
    category: "tul-fon",
    categoryLabel: "Tül ve fon perde",
    location: "Temsili görsel",
    image: "/images/generated/temsil-salon-perde.png",
    imageAlt: "Tavandan zemine uzanan bordo fon ve krem tül perde",
    imagePosition: "32% center",
  },
  {
    id: "zebra-perde-2",
    title: "Temsili: Zebra perde",
    category: "stor-zebra",
    categoryLabel: "Stor ve zebra perde",
    location: "Temsili görsel",
    image: "/images/generated/temsil-zebra-perde.png",
    imageAlt: "Şeritleri ayarlanmış krem zebra perde yakın görünümü",
    imagePosition: "65% center",
  },
  {
    id: "piko-2",
    title: "Temsili: Piko ve nevresim",
    category: "piko",
    categoryLabel: "Piko",
    location: "Temsili görsel",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Bordo piko örtü ile krem nevresim takımının uyumu",
    imagePosition: "center 70%",
  },
] as const;
