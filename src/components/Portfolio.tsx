"use client";

import { useEffect, useRef, useState, useCallback, MouseEvent } from "react";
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

function ProjectCard({
  project,
  index,
  roleLabel,
  detailLabel,
  isSingle,
}: {
  project: Project;
  index: number;
  roleLabel: string;
  detailLabel: string;
  isSingle?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const tags = project.tags || [];
  const visibleTags = tags.slice(0, 6);
  const extraCount = tags.length - visibleTags.length;

  return (
    <article
      ref={ref}
      className={`group bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col h-full ${
        isSingle ? "md:col-span-2" : ""
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
    >
      <div className={isSingle ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center h-full" : "flex flex-col h-full"}>
        {/* Preview Image Mockup */}
        <div className={isSingle ? "lg:col-span-6 order-1 lg:order-2" : "mb-4 sm:mb-5"}>
          <div className="relative aspect-[16/10] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-inner group/img">
            <Image
              src={project.image || "/Simo.png"}
              alt={project.title}
              fill
              sizes={isSingle ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 50vw"}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent pointer-events-none" />
            <span className="absolute top-3 left-3 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-900/75 text-white backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Information */}
        <div className={isSingle ? "lg:col-span-6 flex flex-col justify-between h-full order-2 lg:order-1" : "flex flex-col flex-1"}>
          <div>
            {/* Meta header */}
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                {project.category}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-mono text-slate-500">{project.year}</span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug mb-1.5 tracking-tight line-clamp-2">
              {project.title}
            </h3>

            {/* Role indicator */}
            <div className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
              <span className="truncate">
                {roleLabel}: <span className="text-slate-800">{project.role}</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
              {project.desc}
            </p>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200/60"
                >
                  {tag}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 font-medium border border-slate-200/60">
                  +{extraCount}
                </span>
              )}
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-slate-100">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-indigo-600 rounded-full transition-all duration-200 shadow-xs active:scale-95"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub Code</span>
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-200 rounded-full transition-all duration-200 active:scale-95"
              >
                <span>{detailLabel}</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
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
  const { t } = useLanguage();
  const { data } = usePortfolio();
  const displayProjects =
    data.projects && data.projects.length > 0 ? data.projects : defaultFallbackProjects;

  const INITIAL_MAIN_LIMIT = 4;
  const [showAllMain, setShowAllMain] = useState(false);

  // Pisahkan Project Utama vs Other Projects:
  // Jika belum ada proyek yang diatur flag `featured`-nya (data lama), 2 proyek teratas jadi Project Utama, sisanya Other Projects.
  const hasExplicitFeatured = displayProjects.some((p) => typeof p.featured === "boolean");
  const mainProjects = hasExplicitFeatured
    ? displayProjects.filter((p) => p.featured === true)
    : displayProjects.slice(0, 2);
  const otherProjects = hasExplicitFeatured
    ? displayProjects.filter((p) => p.featured !== true)
    : displayProjects.slice(2);

  const hasMoreMain = mainProjects.length > INITIAL_MAIN_LIMIT;
  const visibleMainProjects = showAllMain
    ? mainProjects
    : mainProjects.slice(0, INITIAL_MAIN_LIMIT);
  const hiddenMainCount = mainProjects.length - INITIAL_MAIN_LIMIT;

  // Horizontal Slider Refs & State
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

  useEffect(() => {
    updateScrollState();
    const el = sliderRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateScrollState, otherProjects.length]);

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
    <section id="proyek" className="py-16 sm:py-24 lg:py-32 bg-white/50 border-t border-slate-200/70 relative overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            {t("work.badge")}
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-3 sm:mb-4">
            {t("work.title")}
          </h2>
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
            {t("work.subtitle")}
          </p>
        </div>

        {/* Main / Featured Projects — 2-Column Grid + Show More Toggle (> 4) */}
        {mainProjects.length > 0 && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
              {visibleMainProjects.map((project, i) => (
                <ProjectCard
                  key={project.id || project.title}
                  project={project}
                  index={i}
                  roleLabel={roleLabel}
                  detailLabel={detailLabel}
                  isSingle={visibleMainProjects.length === 1}
                />
              ))}
            </div>

            {hasMoreMain && (
              <div className="mt-8 sm:mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllMain((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-slate-700 hover:text-indigo-700 text-xs sm:text-sm font-semibold shadow-2xs transition-all cursor-pointer active:scale-95"
                >
                  <span>
                    {showAllMain
                      ? t("work.showLess")
                      : `${t("work.showMore")} (+${hiddenMainCount} ${t("work.moreSuffix")})`}
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${showAllMain ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Other Projects — Horizontal Swipeable Carousel */}
        {otherProjects.length > 0 && (
          <div
            className={
              mainProjects.length > 0
                ? "mt-14 sm:mt-24 pt-10 sm:pt-16 border-t border-slate-200/80"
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
