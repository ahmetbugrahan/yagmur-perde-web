"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, MessageCircle, RefreshCcw, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";

import { whatsappUrl } from "@/lib/whatsapp";
import {
  advisorQuestions,
  getCurtainRecommendation,
  type AdvisorAnswers,
  type AdvisorField,
} from "@/src/data/advisor";

const advisorFields: readonly AdvisorField[] = ["room", "wallColor", "furnitureTone", "style", "light", "privacy"];

export function CurtainAdvisor() {
  const [answers, setAnswers] = useState<Partial<AdvisorAnswers>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();
  const isComplete = advisorFields.every((field) => Boolean(answers[field]));
  const recommendation = hasSubmitted && isComplete
    ? getCurtainRecommendation(answers as AdvisorAnswers)
    : null;

  function updateAnswer(field: AdvisorField, value: string) {
    setAnswers((current) => ({ ...current, [field]: value } as Partial<AdvisorAnswers>));
    setHasSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isComplete) setHasSubmitted(true);
  }

  function resetAdvisor() {
    setAnswers({});
    setHasSubmitted(false);
  }

  const whatsappMessage = recommendation
    ? `Merhaba, Akıllı Perde Danışmanı sonucumla ilgili bilgi almak istiyorum. Öneri: ${recommendation.curtainType}. Tül: ${recommendation.tulleColor.name}. Fon: ${recommendation.curtainColor.name}. Kumaş yoğunluğu: ${recommendation.fabricDensity}.`
    : "";

  return (
    <div className="rounded-[2rem] border border-wine/10 bg-wine-soft p-4 shadow-[0_24px_70px_rgba(74,24,37,0.08)] sm:p-6 lg:p-8">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(23rem,0.82fr)] xl:gap-10">
        <form onSubmit={handleSubmit} className="rounded-[1.5rem] bg-surface p-5 sm:p-7" aria-describedby="advisor-hint">
          <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow">Akıllı Perde Danışmanı</p>
              <h3 className="mt-2 font-display text-3xl font-medium text-ink">Mekânınızı tanıyın</h3>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-wine text-cream">
              <Sparkles aria-hidden="true" size={19} />
            </span>
          </div>
          <p id="advisor-hint" className="mt-4 text-sm leading-6 text-muted">
            Altı kısa seçimi tamamlayın; size uygun perde uyumunu anında hazırlayalım.
          </p>

          <div className="mt-7 space-y-7">
            {advisorQuestions.map((question, questionIndex) => (
              <fieldset key={question.id}>
                <legend className="flex items-center gap-2 text-sm font-bold text-ink">
                  <span className="grid size-6 place-items-center rounded-full bg-wine-soft text-xs text-wine">{questionIndex + 1}</span>
                  {question.label}
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {question.options.map((option) => {
                    const inputId = `${question.id}-${option.id}`;
                    const isSelected = answers[question.id] === option.id;
                    return (
                      <label key={option.id} htmlFor={inputId} className="cursor-pointer">
                        <input
                          id={inputId}
                          name={question.id}
                          type="radio"
                          value={option.id}
                          checked={isSelected}
                          onChange={() => updateAnswer(question.id, option.id)}
                          className="peer sr-only"
                        />
                        <span className="flex min-h-11 items-center justify-between rounded-xl border border-line bg-cream/55 px-3.5 py-2.5 text-sm text-muted transition peer-checked:border-wine peer-checked:bg-wine peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wine hover:border-wine/45">
                          {option.label}
                          <Check aria-hidden="true" size={16} className={isSelected ? "opacity-100" : "opacity-0"} />
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <button type="submit" disabled={!isComplete} className="button button-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0">
            <Sparkles aria-hidden="true" size={18} />
            Önerimi hazırla
          </button>
          <p className="mt-3 text-center text-xs text-muted" aria-live="polite">
            {isComplete ? "Seçimleriniz hazır." : "Devam etmek için tüm seçimleri tamamlayın."}
          </p>
        </form>

        <div className="flex min-h-[27rem] flex-col rounded-[1.5rem] bg-ink p-5 text-cream sm:p-7" aria-live="polite">
          <AnimatePresence mode="wait">
            {recommendation ? (
              <motion.div
                key="recommendation"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="flex h-full flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/55">Size özel ilk öneri</p>
                    <h3 className="mt-2 font-display text-3xl font-medium">{recommendation.curtainType}</h3>
                  </div>
                  <span className="grid size-10 place-items-center rounded-full bg-cream text-wine"><Sparkles aria-hidden="true" size={18} /></span>
                </div>

                <dl className="mt-7 grid gap-3 border-y border-cream/15 py-5 text-sm">
                  <div className="flex items-center justify-between gap-5"><dt className="text-cream/60">Tül rengi</dt><dd className="font-semibold">{recommendation.tulleColor.name}</dd></div>
                  <div className="flex items-center justify-between gap-5"><dt className="text-cream/60">Fon rengi</dt><dd className="font-semibold">{recommendation.curtainColor.name}</dd></div>
                  <div className="flex items-start justify-between gap-5"><dt className="shrink-0 text-cream/60">Kumaş yoğunluğu</dt><dd className="max-w-[14rem] text-right font-semibold">{recommendation.fabricDensity}</dd></div>
                </dl>

                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-cream/55">Renk paleti</p>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {[recommendation.tulleColor, recommendation.curtainColor, recommendation.accentColor].map((color) => (
                      <div key={color.label} className="min-w-0">
                        <span className="block aspect-square rounded-2xl border border-white/15" style={{ backgroundColor: color.hex }} aria-hidden="true" />
                        <span className="mt-2 block text-xs text-cream/55">{color.label}</span>
                        <span className="block truncate text-sm font-semibold">{color.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-sm leading-6 text-cream/70">{recommendation.description}</p>
                <div className="mt-auto grid gap-3 pt-7 sm:grid-cols-2">
                  <a href={whatsappUrl(whatsappMessage)} className="button button-light w-full">
                    <MessageCircle aria-hidden="true" size={18} /> WhatsApp’a gönder
                  </a>
                  <button type="button" onClick={resetAdvisor} className="button border border-cream/25 text-cream hover:bg-cream/10">
                    <RefreshCcw aria-hidden="true" size={17} /> Yeniden seç
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={false}
                animate={{ opacity: 1 }}
                className="flex h-full flex-col items-start justify-end rounded-[1.2rem] bg-[radial-gradient(circle_at_90%_5%,rgba(233,201,203,0.25),transparent_30%)]"
              >
                <span className="grid size-12 place-items-center rounded-full border border-cream/20 bg-cream/10 text-[#e9c9cb]">
                  <Sparkles aria-hidden="true" size={21} />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-cream/55">Öneriniz burada görünecek</p>
                <h3 className="mt-3 max-w-sm font-display text-4xl font-medium leading-none">Evinizin tonuna uygun bir perde uyumu hazırlayalım.</h3>
                <p className="mt-5 max-w-md text-sm leading-6 text-cream/65">Seçimlerinizi tamamladığınızda perde türü, renkler ve kumaş yoğunluğu için kişiselleştirilmiş bir başlangıç önerisi alacaksınız.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-4 px-2 text-center text-xs leading-5 text-muted">Bu öneri ilk yönlendirme içindir; doğru ölçü ve kumaş seçimi için yerinde değerlendirme önerilir.</p>
    </div>
  );
}
