"use client";

import { useEffect, useRef, useState, MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import { useLanguage } from "../context/Providers";
import { usePortfolio, ExperienceItem, ExperienceGalleryItem } from "../context/PortfolioContext";

interface Cert {
  title: string;
  issuer: string;
  year: string;
  desc: string;
  badge: string;
  color: string;
  image: string;
}

interface GalleryModalState {
  role: string;
  organization: string;
  period: string;
  photos: ExperienceGalleryItem[];
  index: number;
}

const workAndEducation: ExperienceItem[] = [
  {
    type: "work",
    role: "Software Developer",
    organization: "Simo System",
    period: "2025 — Sekarang",
    location: "Project-based",
    description:
      "Merancang dan mengembangkan sistem kontrol manajemen operasional terpadu untuk monitoring alur kerja gudang, aktivitas logistik, dan pencatatan audit log pabrik.",
    tags: ["React", "Node.js", "Fullstack", "Management System"],
  },
  {
    type: "work",
    role: "Machine Learning & AI Developer",
    organization: "Independent & Research Projects",
    period: "2024 — Sekarang",
    location: "Yogyakarta",
    description:
      "Membangun pipeline MLOps otomatis untuk estimasi tarif transportasi, model klasifikasi kesehatan baterai dengan Decision Tree, dan aplikasi edukasi adaptif berbasis LLM (Google Gemini).",
    tags: ["Python", "MLflow", "Docker", "FastAPI", "Scikit-Learn"],
  },
  {
    type: "work",
    role: "Fullstack Web Developer",
    organization: "Freelance & Collaborative Projects",
    period: "2023 — 2024",
    location: "Remote",
    description:
      "Membangun berbagai solusi situs web modern (UpSite) berkinerja tinggi dengan arsitektur komponen modular dan fokus pada pengalaman pengguna yang intuitif.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
  },
  {
    type: "education",
    role: "S1 Informatika (Computer Science)",
    organization: "Universitas AMIKOM Yogyakarta",
    period: "2022 — Sekarang",
    location: "Yogyakarta, Indonesia",
    description:
      "Fokus pendalaman kurikulum pada Kecerdasan Buatan (Artificial Intelligence), Algoritma & Struktur Data, Rekayasa Perangkat Lunak, dan Basis Data Skala Besar.",
    tags: ["IPK Unggul", "Computer Science", "Artificial Intelligence"],
  },
];

const certificates: Cert[] = [
  {
    title: "Google Gemini AI Developer",
    issuer: "Lastmile x SmartBridge Indonesia",
    year: "2026",
    desc: "Program intensif membangun aplikasi berbasis Google Gemini AI: prompt engineering, integrasi API, dan solusi Generative AI.",
    badge: "AI & LLM",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    image: "/Sertifikat/lastmile.jpeg",
  },
  {
    title: "Machine Learning Operations (MLOps) for Generative AI",
    issuer: "Google",
    year: "2026",
    desc: "Implementasi MLOps untuk Generative AI: deployment model, pipeline ML, monitoring, dan siklus hidup model di Google Cloud.",
    badge: "MLOps",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    image: "/Sertifikat/Machine Learning Operations (MLOps) for Generative AI.png",
  },
  {
    title: "Prompt Design in Agent Platform",
    issuer: "Google",
    year: "2026",
    desc: "Teknik prompt efektif di Google Agent Platform: prompt engineering, agent workflow, dan optimasi respons AI generatif.",
    badge: "Prompt Eng",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    image: "/Sertifikat/Prompt Design in Agent Platform.png",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2025",
    desc: "Fundamental arsitektur jaringan komputer, model OSI & TCP/IP, protokol IPv4/IPv6, switching, routing, dan konfigurasi perangkat.",
    badge: "Networks",
    color: "bg-slate-100 text-slate-800 border-slate-200",
    image: "/Sertifikat/Cisco.jpeg",
  },
];

function getValidGallery(item: ExperienceItem): ExperienceGalleryItem[] {
  if (!Array.isArray(item.gallery)) return [];
  return item.gallery
    .map((entry: any) =>
      typeof entry === "string"
        ? { url: entry.trim(), caption: "" }
        : { url: (entry?.url || "").trim(), caption: (entry?.caption || "").trim() }
    )
    .filter((entry) => Boolean(entry.url));
}

function ExperienceGalleryStrip({
  photos,
  titleLabel,
  photosLabel,
  hintLabel,
  onSelectPhoto,
}: {
  photos: ExperienceGalleryItem[];
  titleLabel: string;
  photosLabel: string;
  hintLabel: string;
  onSelectPhoto: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const wasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const checkScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 6);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 6);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [photos.length]);

  const scrollTrack = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 14 : 250;
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    setIsDragging(true);
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      wasDraggedRef.current = true;
    }
    trackRef.current.scrollLeft = startScrollRef.current - walk * 1.1;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      wasDraggedRef.current = false;
    }, 50);
  };

  return (
    <div className="mt-5 pt-4 border-t border-slate-100">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {titleLabel}
          </span>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
            {photos.length} {photosLabel}
          </span>
          <span className="hidden sm:inline text-[11px] text-slate-400">· {hintLabel}</span>
        </div>

        {(canLeft || canRight) && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              disabled={!canLeft}
              aria-label="Foto sebelumnya"
              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              disabled={!canRight}
              aria-label="Foto berikutnya"
              className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        onScroll={checkScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`flex items-stretch gap-3.5 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar touch-pan-x [-webkit-overflow-scrolling:touch] ${
          isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {photos.map((photo, photoIdx) => (
          <button
            key={`${photo.url}-${photoIdx}`}
            type="button"
            onClick={() => {
              if (!wasDraggedRef.current) onSelectPhoto(photoIdx);
            }}
            className="group/photo w-[72vw] max-w-[250px] sm:w-[232px] shrink-0 snap-start rounded-2xl p-1.5 bg-[#FAF9F6] border border-slate-200/90 hover:border-indigo-300 hover:bg-white hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5 transition-all duration-300 text-left cursor-pointer flex flex-col select-none"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl bg-slate-100 overflow-hidden">
              <Image
                src={photo.url}
                alt={photo.caption || `Dokumentasi kegiatan ${photoIdx + 1}`}
                fill
                draggable={false}
                sizes="(max-width: 640px) 72vw, 232px"
                className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105 pointer-events-none"
              />
              <span className="absolute top-2 left-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900/70 text-white backdrop-blur-sm">
                {String(photoIdx + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-0 bg-slate-900/0 group-hover/photo:bg-slate-900/15 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover/photo:opacity-100 scale-90 group-hover/photo:scale-100 transition-all w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-md">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                  </svg>
                </span>
              </div>
            </div>
            {photo.caption && (
              <div className="px-2 pt-2 pb-1 flex-1">
                <p className="text-[11px] font-medium text-slate-700 line-clamp-2 leading-snug">
                  {photo.caption}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const { data } = usePortfolio();
  const displayItems = data.experiences && data.experiences.length > 0 ? data.experiences : workAndEducation;
  const displayCerts = (data.certificates && data.certificates.length > 0 ? data.certificates : certificates) as Cert[];
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [selectedGallery, setSelectedGallery] = useState<GalleryModalState | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
        setSelectedGallery(null);
      } else if (selectedGallery && selectedGallery.photos.length > 1) {
        if (e.key === "ArrowRight") {
          setSelectedGallery((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : prev
          );
        } else if (e.key === "ArrowLeft") {
          setSelectedGallery((prev) =>
            prev
              ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
              : prev
          );
        }
      }
    };

    if (selectedCert || selectedGallery) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert, selectedGallery]);

  const handleGalleryTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleGalleryTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || !selectedGallery || selectedGallery.photos.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 45) {
      setSelectedGallery((prev) =>
        prev
          ? {
              ...prev,
              index:
                diff < 0
                  ? (prev.index + 1) % prev.photos.length
                  : (prev.index - 1 + prev.photos.length) % prev.photos.length,
            }
          : prev
      );
    }
  };

  return (
    <section id="pengalaman" className="py-16 sm:py-24 lg:py-32 bg-white/50 border-t border-slate-200/80 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            {t("exp.badge")}
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-3 sm:mb-4">
            {t("exp.title")}
          </h2>
          <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
            {t("exp.subtitle")}
          </p>
        </div>

        {/* Part 1: Timeline Pengalaman Kerja & Pendidikan */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {t("exp.tab.experience")}
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-100 space-y-10 sm:space-y-12">
            {displayItems.map((item, idx) => {
              const gallery = getValidGallery(item);
              const hasGallery = gallery.length > 0;

              const openGalleryAt = (photoIndex: number) => {
                setSelectedGallery({
                  role: item.role,
                  organization: item.organization,
                  period: item.period,
                  photos: gallery,
                  index: photoIndex,
                });
              };

              return (
                <div key={item.id || idx} className="relative group">
                  {/* Timeline node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-3 border-indigo-600 group-hover:scale-125 transition-transform" />

                  <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-7 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-indigo-600 tracking-wide uppercase">
                            {item.organization}
                          </span>
                          {item.type && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-700">
                              {item.type === "work" ? "Pengalaman Kerja" : item.type === "education" ? "Pendidikan Formal" : item.type}
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                          {item.role}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 rounded-full font-medium shrink-0">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {(item.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-600 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Galeri selalu diletakkan di bawah konten saat ada minimal 1 foto; jika 0 foto tampilan tetap persis seperti awal */}
                    {hasGallery && (
                      <ExperienceGalleryStrip
                        photos={gallery}
                        titleLabel={t("exp.galleryTitle")}
                        photosLabel={t("exp.galleryPhotos")}
                        hintLabel={t("exp.galleryHint")}
                        onSelectPhoto={openGalleryAt}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Sertifikasi Terverifikasi dengan Modal Interaktif */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {t("exp.tab.certificates")}
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCerts.map((cert, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-slate-900/80 backdrop-blur-md text-white rounded-full shadow-xs">
                        {cert.year}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${cert.color}`}>
                        {cert.badge}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-medium text-slate-500 truncate">{cert.issuer}</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug mb-2 line-clamp-2">
                      {cert.title}
                    </h4>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {cert.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                  <span>{t("exp.viewCert")}</span>
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bespoke Editorial Archival Lightbox — Frameless Frosted Canvas + Warm Gallery Print Mat + Floating Filmstrip Dock */}
      {selectedGallery && selectedGallery.photos[selectedGallery.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedGallery.role} - ${selectedGallery.organization}`}
          onClick={() => setSelectedGallery(null)}
          onTouchStart={handleGalleryTouchStart}
          onTouchEnd={handleGalleryTouchEnd}
          className="fixed inset-0 z-70 bg-[#0B0F19]/90 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-7 select-none"
        >
          {/* Floating Minimal Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-white min-w-0">
              <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-200 truncate">
                {selectedGallery.organization}
              </span>
              <span className="hidden sm:inline text-white/30">/</span>
              <span className="hidden sm:inline text-xs text-white/75 truncate">
                {selectedGallery.period}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedGallery.photos.length > 1 && (
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 font-mono text-[11px] font-semibold text-white/85">
                  {String(selectedGallery.index + 1).padStart(2, "0")} /{" "}
                  {String(selectedGallery.photos.length).padStart(2, "0")}
                </span>
              )}
              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                aria-label="Tutup galeri"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-all cursor-pointer active:scale-95"
              >
                <span className="hidden sm:inline font-mono text-[10px] text-white/70">ESC</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Centerpiece Archival Print Frame + Side Glass Arrows */}
          <div className="flex-1 flex items-center justify-center my-4 sm:my-6 relative max-w-5xl w-full mx-auto">
            {selectedGallery.photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedGallery((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                        }
                      : prev
                  );
                }}
                aria-label="Foto sebelumnya"
                className="hidden md:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white items-center justify-center backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 mr-5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
            )}

            {/* Warm Ivory Exhibition Print Mat */}
            <figure
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#FAF9F6] p-2.5 sm:p-4 pb-4 sm:pb-5 rounded-2xl sm:rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.65)] ring-1 ring-white/20"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] max-h-[60vh] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900/95">
                <Image
                  key={selectedGallery.photos[selectedGallery.index].url}
                  src={selectedGallery.photos[selectedGallery.index].url}
                  alt={
                    selectedGallery.photos[selectedGallery.index].caption ||
                    `${selectedGallery.role} - foto ${selectedGallery.index + 1}`
                  }
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 95vw, 820px"
                />

                {/* Mobile inline arrows inside frame */}
                {selectedGallery.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedGallery((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                              }
                            : prev
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="md:hidden absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center active:scale-95 cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedGallery((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : prev
                        )
                      }
                      aria-label="Foto berikutnya"
                      className="md:hidden absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/80 text-white border border-white/20 backdrop-blur-md flex items-center justify-center active:scale-95 cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Archival Editorial Print Caption */}
              <figcaption className="mt-3.5 sm:mt-4 px-1.5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-editorial-serif text-base sm:text-xl font-semibold text-slate-900 leading-snug">
                    {selectedGallery.photos[selectedGallery.index].caption ||
                      `${t("exp.galleryTitle")} — ${selectedGallery.organization}`}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 font-medium">
                    {selectedGallery.role} · {selectedGallery.organization}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-slate-400 pt-1 shrink-0">
                  FIG. {String(selectedGallery.index + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>

            {selectedGallery.photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedGallery((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : prev
                  );
                }}
                aria-label="Foto berikutnya"
                className="hidden md:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white items-center justify-center backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0 ml-5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Floating Filmstrip Dock */}
          <div className="max-w-3xl w-full mx-auto flex justify-center">
            {selectedGallery.photos.length > 1 ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-xl max-w-full overflow-x-auto no-scrollbar shadow-xl"
              >
                {selectedGallery.photos.map((p, i) => {
                  const isActive = i === selectedGallery.index;
                  return (
                    <button
                      key={`${p.url}-dock-${i}`}
                      type="button"
                      onClick={() =>
                        setSelectedGallery((prev) => (prev ? { ...prev, index: i } : prev))
                      }
                      aria-label={`Pilih foto ${i + 1}`}
                      className={`relative w-12 h-8 sm:w-14 sm:h-9 rounded-full overflow-hidden shrink-0 transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "ring-2 ring-white scale-105 opacity-100 shadow-md"
                          : "opacity-50 hover:opacity-90"
                      }`}
                    >
                      <Image src={p.url} alt={p.caption || `Foto ${i + 1}`} fill className="object-cover" sizes="56px" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-[11px] font-medium text-white/45 tracking-wide">
                Klik area luar atau tekan ESC untuk kembali
              </p>
            )}
          </div>
        </div>
      )}

      {/* Modal Preview Sertifikat */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-all duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 relative animate-fade-in-up"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                  {selectedCert.issuer} · {selectedCert.year}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">{selectedCert.title}</h3>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup modal"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image viewer */}
            <div className="relative aspect-[16/11] w-full bg-slate-50 flex items-center justify-center p-4">
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>
            </div>

            {/* Footer description */}
            <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-600 max-w-lg leading-relaxed">
                {selectedCert.desc}
              </p>
              <button
                onClick={() => setSelectedCert(null)}
                className="self-end sm:self-auto px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-indigo-600 transition-colors shrink-0"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
