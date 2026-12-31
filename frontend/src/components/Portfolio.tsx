"use client";

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  CSSProperties,
  MouseEvent,
  TouchEvent,
} from "react";
import Image from "next/image";
import { useLanguage } from "../context/Providers";
import { usePortfolio, Project } from "../context/PortfolioContext";

const defaultFallbackProjects: Project[] = [
  {
    id: 1,
    title: "Simo System",
    category: "Enterprise Web System",
    year: "2025",
    role: "Fullstack Software Developer",
    desc: "Platform kontrol operasional terintegrasi untuk pemantauan progres warehouse, logistik, quality control, dan audit log operasional industri secara real-time.",
    tags: ["React", "Node.js", "Fullstack", "Management System", "Tailwind CSS"],
    image: "/Simo.png",
    github: "https://github.com/Arsyacoo/Simo-System.git",
    live: "https://github.com/Arsyacoo/Simo-System.git",
    featured: true,
  },
  {
    id: 2,
    title: "MLOps Tarif Transportasi Online",
    category: "Machine Learning & DevOps",
    year: "2024",
    role: "Machine Learning Engineer",
    desc: "Mini pipeline MLOps otomatis untuk estimasi tarif transportasi online, mencakup versioning model dengan MLflow, kontainerisasi Docker, dan deployment REST API.",
    tags: ["Python", "MLflow", "Docker", "FastAPI", "Scikit-Learn"],
    image: "/mlops.png",
    github: "https://github.com/FikihRizaldi/Mini-Pipeline-MLOps-untuk-Estimasi-Tarif-Transportasi-Online",
    live: "https://github.com/FikihRizaldi/Mini-Pipeline-MLOps-untuk-Estimasi-Tarif-Transportasi-Online",
    featured: true,
  },
  {
    id: 3,
    title: "Battery Health Decision Tree",
    category: "Data Science & Diagnostics",
    year: "2024",
    role: "Data Scientist",
    desc: "Sistem klasifikasi cerdas kesehatan baterai berbasis algoritma Decision Tree untuk menganalisis degradasi kapasitas dan status kesehatan komponen secara akurat.",
    tags: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Data Analytics"],
    image: "/battery.png",
    github: "https://github.com/FikihRizaldi/Battery-Health-Decision-Tree-.git",
    live: "https://github.com/FikihRizaldi/Battery-Health-Decision-Tree-.git",
    featured: false,
  },
  {
    id: 4,
    title: "Upsite Web Platform",
    category: "Modern Web Platform",
    year: "2024",
    role: "Fullstack Web Developer",
    desc: "Aplikasi web modern berkecepatan tinggi dengan optimasi antarmuka intuitif, arsitektur komponen modular, dan performa responsif lintas perangkat.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/Upsite.png",
    github: "https://github.com/FikihRizaldi/UpSite",
    live: "https://github.com/FikihRizaldi/UpSite",
    featured: false,
  },
  {
    id: 5,
    title: "Smart Learning Sora AI",
    category: "Generative AI Application",
    year: "2024",
    role: "AI Developer",
    desc: "Platform pembelajaran adaptif interaktif berbasis Generative AI dan LLM untuk personalisasi materi belajar secara kontekstual sesuai kebutuhan pengguna.",
    tags: ["Generative AI", "LLM", "Python", "React", "FastAPI"],
    image: "/sora.png",
    github: "https://github.com/FikihRizaldi/Smart-Learning",
    live: "https://github.com/FikihRizaldi/Smart-Learning",
    featured: false,
  },
];

function FeaturedFolioDeck({
  projects,
  roleLabel,
  detailLabel,
  lang,
}: {
  projects: Project[];
  roleLabel: string;
  detailLabel: string;
  lang: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [exitingPlate, setExitingPlate] = useState<{ idx: number; dir: "next" | "prev" } | null>(null);
  const [isDraggingPlate, setIsDraggingPlate] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const suppressClickRef = useRef(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const count = projects.length;
  const safeIdx = activeIdx < count ? activeIdx : 0;
  const activeProject = projects[safeIdx];

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const shuffleTo = useCallback(
    (targetIdx: number, dir: "next" | "prev" = "next") => {
      if (count <= 1) return;
      const normalizedTarget = ((targetIdx % count) + count) % count;
      if (normalizedTarget === safeIdx) return;

      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      setExitingPlate({ idx: safeIdx, dir });
      setActiveIdx(normalizedTarget);

      exitTimerRef.current = setTimeout(() => {
        setExitingPlate(null);
      }, 220);
    },
    [count, safeIdx]
  );

  const goPrev = useCallback(() => {
    shuffleTo(safeIdx - 1, "prev");
  }, [shuffleTo, safeIdx]);

  const goNext = useCallback(() => {
    shuffleTo(safeIdx + 1, "next");
  }, [shuffleTo, safeIdx]);

  const markClickSuppressed = () => {
    suppressClickRef.current = true;
    setTimeout(() => {
      suppressClickRef.current = false;
    }, 150);
  };

  // Desktop mouse drag (only engages once moved > 10px so normal clicks ALWAYS pass straight to native onClick!)
  const handleFrontMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (count <= 1 || e.button !== 0) return;
    const startX = e.clientX;
    const startY = e.clientY;
    let moved = false;

    const onWindowMove = (moveEvent: globalThis.MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!moved && Math.abs(dx) > 10) {
        moved = true;
        setIsDraggingPlate(true);
      }
      if (moved) {
        const clampedY = Math.max(-18, Math.min(18, dy * 0.14));
        dragOffsetRef.current = { x: dx, y: clampedY };
        setDragOffset({ x: dx, y: clampedY });
      }
    };

    const onWindowUp = () => {
      window.removeEventListener("mousemove", onWindowMove);
      window.removeEventListener("mouseup", onWindowUp);

      if (!moved) return;

      const finalDx = dragOffsetRef.current.x;
      dragOffsetRef.current = { x: 0, y: 0 };
      setIsDraggingPlate(false);
      setDragOffset({ x: 0, y: 0 });
      markClickSuppressed();

      if (finalDx >= 45) {
        goPrev();
      } else if (finalDx <= -45) {
        goNext();
      }
    };

    window.addEventListener("mousemove", onWindowMove);
    window.addEventListener("mouseup", onWindowUp);
  };

  // Mobile touch swipe (taps pass straight to native onClick!)
  const handleFrontTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
    dragOffsetRef.current = { x: 0, y: 0 };
  };

  const handleFrontTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const t = e.touches[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      setIsDraggingPlate(true);
      const clampedY = Math.max(-14, Math.min(14, dy * 0.12));
      dragOffsetRef.current = { x: dx, y: clampedY };
      setDragOffset({ x: dx, y: clampedY });
    }
  };

  const handleFrontTouchEnd = () => {
    if (!touchStartRef.current) return;
    const finalDx = dragOffsetRef.current.x;
    touchStartRef.current = null;
    dragOffsetRef.current = { x: 0, y: 0 };
    setIsDraggingPlate(false);
    setDragOffset({ x: 0, y: 0 });

    if (Math.abs(finalDx) >= 45) {
      markClickSuppressed();
      if (finalDx > 0) goPrev();
      else goNext();
    }
  };

  if (!activeProject) return null;

  const dragStyle = {
    "--drag-x": `${dragOffset.x}px`,
    "--drag-y": `${dragOffset.y}px`,
    "--drag-rot": `${Math.max(-10, Math.min(10, dragOffset.x * 0.032))}deg`,
  } as CSSProperties;

  return (
    <div>
      {/* Main Tactile Spread: Stacked Widescreen Plates (Left) + Open-Air Editorial Colophon (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
        {/* LEFT: Physical Stacked Widescreen Project Plates */}
        <div className="lg:col-span-7">
          <div className="relative px-3 pt-2 pb-9 sm:px-7 sm:pt-3 sm:pb-11 select-none">
            <div className="relative w-full aspect-[16/10]">
              {projects.map((project, idx) => {
                const offset = (idx - safeIdx + count) % count;
                const depthAttr = offset <= 3 ? String(offset) : "hidden";
                const isFront = offset === 0;
                const isExiting = exitingPlate?.idx === idx && !isFront;

                return (
                  <div
                    key={project.id || project.title}
                    data-depth={isExiting ? "exiting" : depthAttr}
                    data-exiting={isExiting ? exitingPlate.dir : undefined}
                    data-dragging={isFront && isDraggingPlate ? "true" : "false"}
                    style={isFront ? dragStyle : undefined}
                    onMouseDown={isFront ? handleFrontMouseDown : undefined}
                    onTouchStart={isFront ? handleFrontTouchStart : undefined}
                    onTouchMove={isFront ? handleFrontTouchMove : undefined}
                    onTouchEnd={isFront ? handleFrontTouchEnd : undefined}
                    onTouchCancel={isFront ? handleFrontTouchEnd : undefined}
                    onClick={() => {
                      if (count <= 1) return;
                      if (suppressClickRef.current) {
                        suppressClickRef.current = false;
                        return;
                      }
                      if (isFront) {
                        goNext();
                      } else if (offset <= 3) {
                        shuffleTo(idx, "next");
                      }
                    }}
                    role={count > 1 ? "button" : undefined}
                    tabIndex={offset <= 2 && count > 1 ? 0 : -1}
                    aria-label={
                      isFront
                        ? `${project.title} — klik atau geser untuk shuffle proyek`
                        : `Tampilkan ${project.title}`
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isFront) goNext();
                        else shuffleTo(idx, "next");
                      }
                    }}
                    className={`project-folio-plate bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl border border-slate-200/90 touch-pan-y ${
                      isFront
                        ? count > 1
                          ? isDraggingPlate
                            ? "cursor-grabbing"
                            : "cursor-pointer"
                          : "cursor-default"
                        : offset <= 3
                          ? "cursor-pointer"
                          : ""
                    }`}
                  >
                    <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-100">
                      <Image
                        src={project.image || "/Simo.png"}
                        alt={project.title}
                        fill
                        draggable={false}
                        priority={isFront}
                        sizes="(max-width: 1024px) 92vw, 56vw"
                        className="object-cover object-top pointer-events-none select-none"
                      />
                      {/* Subtle warm-paper veil on peeking back plates so front plate pops effortlessly */}
                      {!isFront && (
                        <div className="absolute inset-0 bg-[#FAF9F6]/22 hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Handwritten interaction cue directly beneath the physical deck */}
          {count > 1 && (
            <div className="flex items-center justify-between px-3 sm:px-7 -mt-2">
              <div className="inline-flex items-center gap-2 text-slate-400 select-none">
                <svg className="w-4 h-4 -rotate-6 text-slate-400/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
                <span className="font-handwritten text-lg sm:text-xl text-slate-500 -rotate-1">
                  {lang === "id" ? "klik atau geser untuk shuffle" : "click or drag to shuffle"}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Proyek utama sebelumnya"
                  className="w-8 h-8 rounded-full border border-slate-300/80 bg-[#FAF9F6]/80 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Proyek utama berikutnya"
                  className="w-8 h-8 rounded-full border border-slate-300/80 bg-[#FAF9F6]/80 hover:border-slate-900 hover:bg-slate-900 hover:text-white text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Open-Air Editorial Colophon (No Box, Typography-First) */}
        <div
          key={activeProject.id || `${activeProject.title}-${safeIdx}`}
          className="lg:col-span-5 editorial-reveal space-y-4 sm:space-y-5 px-1 sm:px-0"
        >
          {/* Issue Numeral & Year Hairline */}
          <div className="flex items-baseline justify-between pb-3 border-b border-slate-900/12">
            <div className="flex items-baseline gap-1.5">
              <span className="font-editorial-serif italic text-3xl sm:text-4xl font-semibold text-slate-900 leading-none">
                {String(safeIdx + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs text-slate-400">
                / {String(count).padStart(2, "0")}
              </span>
            </div>
            <span className="font-mono text-xs tracking-[0.16em] text-slate-400">
              {activeProject.year}
            </span>
          </div>

          {/* Category Eyebrow (Bare Typography, No Pill) */}
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
              {activeProject.category}
            </p>
            <h3 className="font-editorial-serif text-2xl sm:text-[34px] font-bold text-slate-950 leading-[1.14] tracking-tight">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500">
              <span className="font-editorial-serif italic text-slate-400 mr-1.5">{roleLabel}</span>
              <span className="font-semibold text-slate-800">{activeProject.role}</span>
            </p>
          </div>

          {/* Editorial Description */}
          <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.72]">
            {activeProject.desc}
          </p>

          {/* Typographic Stack Line (Slash-Separated, Zero Pill Clutter) */}
          {(activeProject.tags || []).length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs font-mono text-slate-500">
              {(activeProject.tags || []).map((tag, i) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  {i > 0 && <span className="text-slate-300">/</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          )}

          {/* Editorial Actions: Solid Ink CTA + Hairline Underlined Link */}
          <div className="flex flex-wrap items-center gap-5 pt-3">
            {activeProject.github && (
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-indigo-600 rounded-full transition-colors duration-200 active:scale-95"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub Code</span>
              </a>
            )}

            {activeProject.live && (
              <a
                href={activeProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 pb-0.5 text-xs font-semibold text-slate-900 hover:text-indigo-600 border-b border-slate-900/35 hover:border-indigo-600 transition-colors duration-200"
              >
                <span>{detailLabel}</span>
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function OtherProjectCard({
  project,
  roleLabel,
  detailLabel,
  wasDraggedRef,
}: {
  project: Project;
  roleLabel: string;
  detailLabel: string;
  wasDraggedRef: React.MutableRefObject<boolean>;
}) {
  const tags = project.tags || [];
  const visibleTags = tags.slice(0, 4);
  const extraCount = tags.length - visibleTags.length;

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (wasDraggedRef.current) {
      e.preventDefault();
    }
  };

  return (
    <article className="group w-[82vw] max-w-[320px] sm:max-w-none sm:w-[360px] lg:w-[376px] shrink-0 snap-start bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-300 flex flex-col select-none">
      {/* Top Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
        <Image
          src={project.image || "/Simo.png"}
          alt={project.title}
          fill
          draggable={false}
          sizes="(max-width: 640px) 82vw, 376px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1">
        {/* Meta header */}
        <div className="flex items-center gap-2 mb-2.5">
          <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full truncate max-w-[75%]">
            {project.category}
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-xs font-mono text-slate-500 shrink-0">{project.year}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug mb-1.5 tracking-tight line-clamp-1">
          {project.title}
        </h3>

        {/* Role */}
        <div className="text-[11px] font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
          <span className="truncate">
            {roleLabel}: <span className="text-slate-800">{project.role}</span>
          </span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
          {project.desc}
        </p>

        {/* Compact Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200/60"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 font-medium border border-slate-200/60">
              +{extraCount}
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="mt-auto pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-indigo-600 rounded-full transition-all duration-200 shadow-xs active:scale-95"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-200 rounded-full transition-all duration-200 active:scale-95"
            >
              <span>{detailLabel}</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const { lang, t } = useLanguage();
  const { data } = usePortfolio();
  const displayProjects =
    data.projects && data.projects.length > 0 ? data.projects : defaultFallbackProjects;

  // Pisahkan Project Utama vs Other Projects:
  // Jika belum ada proyek yang diatur flag `featured`-nya (data lama), 2 proyek teratas jadi Project Utama, sisanya Other Projects.
  const hasExplicitFeatured = displayProjects.some((p) => typeof p.featured === "boolean");
  const mainProjects = hasExplicitFeatured
    ? displayProjects.filter((p) => p.featured === true)
    : displayProjects.slice(0, 2);
  const otherProjects = hasExplicitFeatured
    ? displayProjects.filter((p) => p.featured !== true)
    : displayProjects.slice(2);

  // Horizontal Slider Refs & State (Other Projects)
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const wasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const getCardStep = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return 340;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return 340;
    const style = window.getComputedStyle(el);
    const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
    return firstCard.offsetWidth + gap;
  }, []);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);

    const cardStep = getCardStep();
    if (cardStep > 0) {
      const idx = Math.round(scrollLeft / cardStep);
      setActiveSlide(Math.max(0, Math.min(otherProjects.length - 1, idx)));
    }
  }, [getCardStep, otherProjects.length]);

  const otherProjectsKey = otherProjects.map((p) => p.id ?? p.title).join("|");

  // Always start Other Projects slider cleanly from the leftmost card on initial load / data refresh
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    setActiveSlide(0);
    updateScrollState();

    const rafId = window.requestAnimationFrame(() => {
      if (!sliderRef.current) return;
      sliderRef.current.scrollLeft = 0;
      setActiveSlide(0);
      updateScrollState();
    });

    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [updateScrollState, otherProjectsKey]);

  const scrollSlider = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = getCardStep();
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const step = getCardStep();
    el.scrollTo({
      left: index * step,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    setIsDragging(true);
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !sliderRef.current) return;
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      wasDraggedRef.current = true;
    }
    sliderRef.current.scrollLeft = startScrollLeftRef.current - walk * 1.15;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      wasDraggedRef.current = false;
    }, 50);
  };

  const roleLabel = t("work.role");
  const detailLabel = t("work.detail");

  return (
    <section id="proyek" className="py-16 sm:py-24 lg:py-32 bg-transparent border-t border-slate-200/70 relative overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Section Header (Clean, Un-boxed) */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-indigo-600">
              {t("work.badge")}
            </span>
            <span className="h-px w-10 bg-slate-300" />
          </div>
          <h2 className="font-editorial-serif text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight leading-[1.1] mb-3 sm:mb-4">
            {t("work.title")}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {t("work.subtitle")}
          </p>
        </div>

        {/* Main / Featured Projects — Tactile Stacked Studio Folio Deck */}
        {mainProjects.length > 0 && (
          <FeaturedFolioDeck
            projects={mainProjects}
            roleLabel={roleLabel}
            detailLabel={detailLabel}
            lang={lang}
          />
        )}

        {/* Other Projects — Horizontal Swipeable Carousel */}
        {otherProjects.length > 0 && (
          <div
            className={
              mainProjects.length > 0
                ? "mt-16 sm:mt-24 pt-10 sm:pt-16 border-t border-slate-200/80"
                : ""
            }
          >
            {/* Header + Carousel Controls */}
            <div className="flex items-end justify-between gap-3 mb-6 sm:mb-8">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200/80 text-slate-700 rounded-full text-[11px] font-semibold tracking-wide uppercase mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  <span>{t("work.otherBadge")}</span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono text-slate-500">{otherProjects.length}</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {t("work.otherTitle")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{t("work.otherSubtitle")}</p>
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollSlider("left")}
                  disabled={!canScrollLeft}
                  aria-label="Proyek sebelumnya"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 disabled:hover:text-slate-700 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider("right")}
                  disabled={!canScrollRight}
                  aria-label="Proyek berikutnya"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 disabled:hover:text-slate-700 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable Track — edge-to-edge swipe on mobile */}
            <div className="relative">
              <div
                ref={sliderRef}
                onScroll={updateScrollState}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={stopDragging}
                onMouseLeave={stopDragging}
                className={`flex items-stretch gap-4 sm:gap-6 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 scroll-pl-4 sm:scroll-pl-0 pb-4 pt-1 no-scrollbar touch-pan-x [-webkit-overflow-scrolling:touch] ${
                  isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
                }`}
              >
                {otherProjects.map((project) => (
                  <OtherProjectCard
                    key={project.id || project.title}
                    project={project}
                    roleLabel={roleLabel}
                    detailLabel={detailLabel}
                    wasDraggedRef={wasDraggedRef}
                  />
                ))}
              </div>
            </div>

            {/* Slide Indicator Dots */}
            {otherProjects.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-4">
                {otherProjects.map((project, idx) => (
                  <button
                    key={project.id || project.title}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Lihat proyek ${project.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeSlide === idx
                        ? "w-7 bg-indigo-600"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
