export type ProductCategory = {
  id: "tul-fon" | "stor-zebra" | "nevresim" | "piko" | "ceyiz";
  title: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  whatsappMessage: string;
};

export const productCategories: readonly ProductCategory[] = [
  {
    id: "tul-fon",
    title: "Tül ve fon perde",
    label: "Işığın en zarif hâli",
    description: "Işığı yumuşatan tüller ve mekâna karakter katan fonlarla dengeli, size özel bir görünüm.",
    image: "/images/generated/temsil-salon-perde.png",
    imageAlt: "Krem tül ve bordo fon perdeli sıcak tonlarda modern salon",
    imagePosition: "center",
    whatsappMessage: "Merhaba, tül ve fon perde seçenekleri hakkında bilgi almak istiyorum.",
  },
  {
    id: "stor-zebra",
    title: "Stor ve zebra perde",
    label: "Sade ve işlevsel",
    description: "Gün ışığını kolayca kontrol eden, modern yaşam alanlarına uyumlu mekanizmalı çözümler.",
    image: "/images/generated/temsil-zebra-perde.png",
    imageAlt: "Krem renkli zebra perde uygulanmış modern pencere",
    imagePosition: "center",
    whatsappMessage: "Merhaba, stor ve zebra perde seçenekleri hakkında bilgi almak istiyorum.",
  },
  {
    id: "nevresim",
    title: "Nevresim",
    label: "Yumuşak bir başlangıç",
    description: "Rahatlık, doku ve zamansız renkleri buluşturan özenli yatak tekstili seçenekleri.",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Krem nevresim takımıyla hazırlanmış zarif yatak odası",
    imagePosition: "center 38%",
    whatsappMessage: "Merhaba, nevresim ürünleri hakkında bilgi almak istiyorum.",
  },
  {
    id: "piko",
    title: "Piko",
    label: "İnce işçilik",
    description: "Yatak odanıza renk ve doku kazandıran, zarif dikiş detaylarıyla tamamlanan piko ürünleri.",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Krem nevresim üzerinde bordo dokulu piko örtü",
    imagePosition: "center 78%",
    whatsappMessage: "Merhaba, piko ürünleri ve uygulamaları hakkında bilgi almak istiyorum.",
  },
  {
    id: "ceyiz",
    title: "Çeyiz ürünleri",
    label: "Yeni başlangıçlara",
    description: "Birbiriyle uyumlu, kullanışlı ve özenle seçilmiş ev tekstili parçalarından oluşan çeyiz seçenekleri.",
    image: "/images/generated/temsil-nevresim-piko.png",
    imageAlt: "Krem ve bordo tonlarında uyumlu çeyiz tekstili seçkisi",
    imagePosition: "left 48%",
    whatsappMessage: "Merhaba, çeyiz ürünleri ve set seçenekleri hakkında bilgi almak istiyorum.",
  },
] as const;
