"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Expand, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import { assetPath } from "@/lib/asset-path";
import type { GalleryFilter } from "@/src/data/content-types";
import type { GalleryProject } from "@/src/data/gallery";

type Filter = GalleryFilter;

type ProjectGalleryProps = {
  projects: readonly GalleryProject[];
  filters: readonly Filter[];
};

export function ProjectGallery({ projects, filters }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<Filter["id"]>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects = useMemo(
    () => activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter, projects],
  );

  const selectedIndex = filteredProjects.findIndex((project) => project.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  function closeLightbox() {
    setSelectedId(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }

  function moveSelection(direction: 1 | -1) {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIndex].id);
  }

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") moveSelection(1);
      if (event.key === "ArrowLeft") moveSelection(-1);

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  function selectFilter(filter: Filter["id"]) {
    setActiveFilter(filter);
    setSelectedId(null);
  }

  return (
    <>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Uygulama kategorileri">
        {filters.map((filter) => {
          const isActive = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => selectFilter(filter.id)}
              aria-pressed={isActive}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                isActive ? "border-wine bg-wine text-cream" : "border-line bg-surface text-muted hover:border-wine/40 hover:text-wine"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">{filteredProjects.length} uygulama gösteriliyor.</p>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.16) }}
              className="group"
            >
              <button
                type="button"
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setSelectedId(project.id);
                }}
                className="block w-full text-left"
                aria-label={`${project.title} görselini büyüt`}
              >
                <span className={`relative block overflow-hidden rounded-[1.5rem] bg-wine-soft ${index % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
                  <Image
                    src={assetPath(project.image)}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    style={{ objectPosition: project.imagePosition }}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                  <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-cream/90 text-wine opacity-100 backdrop-blur-sm transition md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                    <Expand aria-hidden="true" size={18} />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5 text-cream">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-cream/65">{project.categoryLabel}</span>
                    <span className="mt-1 block font-display text-2xl font-medium">{project.title}</span>
                    <span className="mt-2 flex items-center gap-1.5 text-xs text-cream/65">
                      <MapPin aria-hidden="true" size={14} /> {project.location}
                    </span>
                  </span>
                </span>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-ink/95 p-3 backdrop-blur-md md:p-8"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-dialog-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-[min(90dvh,56rem)] w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] bg-cream"
            >
              <div className="relative min-h-0 flex-1 bg-ink">
                <Image
                  src={assetPath(selectedProject.image)}
                  alt={selectedProject.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 90vw"
                  className="object-contain"
                />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-cream text-ink shadow-lg transition hover:bg-white md:right-5 md:top-5"
                  aria-label="Büyük görseli kapat"
                >
                  <X aria-hidden="true" size={21} />
                </button>
                <button
                  type="button"
                  onClick={() => moveSelection(-1)}
                  className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-full bg-cream text-ink shadow-lg transition hover:bg-white md:bottom-auto md:top-1/2 md:-translate-y-1/2"
                  aria-label="Önceki görsel"
                >
                  <ArrowLeft aria-hidden="true" size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => moveSelection(1)}
                  className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-cream text-ink shadow-lg transition hover:bg-white md:bottom-auto md:top-1/2 md:-translate-y-1/2"
                  aria-label="Sonraki görsel"
                >
                  <ArrowRight aria-hidden="true" size={20} />
                </button>
              </div>
              <div className="px-5 py-4 md:flex md:items-center md:justify-between md:px-7 md:py-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-wine">{selectedProject.categoryLabel}</p>
                  <h3 id="gallery-dialog-title" className="mt-1 font-display text-2xl font-medium text-ink md:text-3xl">{selectedProject.title}</h3>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted md:mt-0"><MapPin aria-hidden="true" size={15} /> {selectedProject.location}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
