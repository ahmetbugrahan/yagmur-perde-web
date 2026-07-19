type AdvisorOption<T extends string> = {
  id: T;
  label: string;
};

export const roomOptions = [
  { id: "living-room", label: "Salon" },
  { id: "bedroom", label: "Yatak odası" },
  { id: "kitchen", label: "Mutfak" },
  { id: "study", label: "Çalışma odası" },
  { id: "youth-room", label: "Genç odası" },
] as const satisfies readonly AdvisorOption<string>[];

export const wallColorOptions = [
  { id: "warm-white", label: "Sıcak beyaz" },
  { id: "cream", label: "Krem / bej" },
  { id: "stone", label: "Taş grisi" },
  { id: "sage", label: "Adaçayı yeşili" },
  { id: "blue-grey", label: "Mavi gri" },
  { id: "terracotta", label: "Toprak tonu" },
] as const satisfies readonly AdvisorOption<string>[];

export const furnitureToneOptions = [
  { id: "light-wood", label: "Açık ahşap" },
  { id: "walnut", label: "Ceviz" },
  { id: "cream", label: "Krem / açık ton" },
  { id: "grey", label: "Gri" },
  { id: "dark", label: "Koyu ton" },
  { id: "black", label: "Siyah" },
] as const satisfies readonly AdvisorOption<string>[];

export const styleOptions = [
  { id: "modern", label: "Modern" },
  { id: "minimal", label: "Minimal" },
  { id: "classic", label: "Klasik" },
  { id: "scandinavian", label: "İskandinav" },
  { id: "bohemian", label: "Bohem" },
] as const satisfies readonly AdvisorOption<string>[];

export const lightOptions = [
  { id: "bright", label: "Bol gün ışığı" },
  { id: "balanced", label: "Dengeli ışık" },
  { id: "soft", label: "Yumuşak / loş" },
] as const satisfies readonly AdvisorOption<string>[];

export const privacyOptions = [
  { id: "low", label: "Düşük" },
  { id: "medium", label: "Orta" },
  { id: "high", label: "Yüksek" },
] as const satisfies readonly AdvisorOption<string>[];

export type AdvisorAnswers = {
  room: (typeof roomOptions)[number]["id"];
  wallColor: (typeof wallColorOptions)[number]["id"];
  furnitureTone: (typeof furnitureToneOptions)[number]["id"];
  style: (typeof styleOptions)[number]["id"];
  light: (typeof lightOptions)[number]["id"];
  privacy: (typeof privacyOptions)[number]["id"];
};

export type AdvisorField = keyof AdvisorAnswers;

export const advisorQuestions: readonly {
  id: AdvisorField;
  label: string;
  options: readonly AdvisorOption<string>[];
}[] = [
  { id: "room", label: "Oda türü", options: roomOptions },
  { id: "wallColor", label: "Duvar rengi", options: wallColorOptions },
  { id: "furnitureTone", label: "Mobilya tonu", options: furnitureToneOptions },
  { id: "style", label: "Dekorasyon tarzı", options: styleOptions },
  { id: "light", label: "Işık tercihi", options: lightOptions },
  { id: "privacy", label: "Mahremiyet ihtiyacı", options: privacyOptions },
] as const;

type PaletteColor = {
  label: string;
  name: string;
  hex: string;
};

export type CurtainRecommendation = {
  curtainType: string;
  tulleColor: PaletteColor;
  curtainColor: PaletteColor;
  accentColor: PaletteColor;
  fabricDensity: string;
  description: string;
};

const tulleByWall: Record<AdvisorAnswers["wallColor"], PaletteColor> = {
  "warm-white": { label: "Tül", name: "Kırık beyaz", hex: "#F4EFE5" },
  cream: { label: "Tül", name: "Fildişi", hex: "#EEE3D1" },
  stone: { label: "Tül", name: "Dumanlı ekru", hex: "#D9D4CC" },
  sage: { label: "Tül", name: "Doğal keten", hex: "#DED9C8" },
  "blue-grey": { label: "Tül", name: "Açık ekru", hex: "#E7E2D9" },
  terracotta: { label: "Tül", name: "Kum beji", hex: "#DCC9AF" },
};

const curtainByWall: Record<AdvisorAnswers["wallColor"], PaletteColor> = {
  "warm-white": { label: "Fon", name: "Bordo", hex: "#681F35" },
  cream: { label: "Fon", name: "Kiremit", hex: "#985342" },
  stone: { label: "Fon", name: "Vizon", hex: "#867A70" },
  sage: { label: "Fon", name: "Koyu zeytin", hex: "#525D48" },
  "blue-grey": { label: "Fon", name: "Petrol", hex: "#294D59" },
  terracotta: { label: "Fon", name: "Kum beji", hex: "#A98563" },
};

const accentByFurniture: Record<AdvisorAnswers["furnitureTone"], PaletteColor> = {
  "light-wood": { label: "Vurgu", name: "Bal meşesi", hex: "#B98555" },
  walnut: { label: "Vurgu", name: "Ceviz", hex: "#6B4635" },
  cream: { label: "Vurgu", name: "Sıcak kum", hex: "#C9B49A" },
  grey: { label: "Vurgu", name: "Gri bej", hex: "#9B948D" },
  dark: { label: "Vurgu", name: "Koyu kahve", hex: "#4D3932" },
  black: { label: "Vurgu", name: "Antrasit", hex: "#39383A" },
};

function labelFor<T extends string>(options: readonly AdvisorOption<T>[], value: T) {
  return options.find((option) => option.id === value)?.label ?? value;
}

function selectCurtainType(answers: AdvisorAnswers) {
  if (answers.room === "kitchen" || answers.room === "study") {
    return answers.privacy === "high" ? "Zebra perde + ince tül" : "Zebra perde";
  }

  if (answers.privacy === "high" && answers.light === "soft") {
    return "Blackout fon perde + kırık beyaz tül";
  }

  if (answers.privacy === "high") {
    return "Sık dokulu tül + fon perde";
  }

  if (answers.light === "bright") {
    return "Tül perde + güneş kırıcı fon";
  }

  return answers.room === "bedroom" ? "Yumuşak tül + fon perde" : "Keten dokulu tül + fon perde";
}

function selectCurtainColor(answers: AdvisorAnswers) {
  if (answers.style === "minimal") {
    return { label: "Fon", name: "Taş beji", hex: "#A69582" };
  }

  if (answers.style === "scandinavian") {
    return { label: "Fon", name: "Açık vizon", hex: "#A99B8C" };
  }

  if (answers.style === "bohemian") {
    return { label: "Fon", name: "Tarçın", hex: "#9A5C42" };
  }

  if (answers.style === "classic") {
    return { label: "Fon", name: "Derin bordo", hex: "#681F35" };
  }

  if (answers.furnitureTone === "black") {
    return { label: "Fon", name: "Duman grisi", hex: "#5A5553" };
  }

  return curtainByWall[answers.wallColor];
}

function selectFabricDensity(answers: AdvisorAnswers) {
  if (answers.privacy === "high") return "Yoğun — astarlı veya blackout destekli";
  if (answers.light === "bright") return "Orta yoğunluk — güneşi yumuşatan dokuma";
  if (answers.room === "kitchen" || answers.room === "study") return "Orta yoğunluk — kolay kullanımlı mekanizma";
  return "Hafif — akışkan ve doğal dokulu";
}

export function getCurtainRecommendation(answers: AdvisorAnswers): CurtainRecommendation {
  const room = labelFor(roomOptions, answers.room).toLocaleLowerCase("tr-TR");
  const light = labelFor(lightOptions, answers.light).toLocaleLowerCase("tr-TR");
  const privacy = labelFor(privacyOptions, answers.privacy).toLocaleLowerCase("tr-TR");
  const style = labelFor(styleOptions, answers.style).toLocaleLowerCase("tr-TR");

  return {
    curtainType: selectCurtainType(answers),
    tulleColor: tulleByWall[answers.wallColor],
    curtainColor: selectCurtainColor(answers),
    accentColor: accentByFurniture[answers.furnitureTone],
    fabricDensity: selectFabricDensity(answers),
    description: `${room} için ${light} tercihini ve ${privacy} mahremiyet ihtiyacını dengeleyen ${style} bir görünüm öneriyoruz. Seçilen tonlar, duvar ve mobilyanızla yumuşak bir bütünlük kurar.`,
  };
}
