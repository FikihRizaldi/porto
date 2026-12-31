"use client";

import { useEffect, useRef, useState, MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import { useLanguage } from "../context/Providers";
import { usePortfolio, ExperienceItem, ExperienceGalleryItem } from "../context/PortfolioContext";

interface Cert {
  id?: number;
  title: string;
  issuer: string;
  year: string;
  desc: string;
  badge: string;
  color?: string;
  image: string;
  featured?: boolean;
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
        ? { url: entry.trim(), caption: "", description: "" }
        : {
            url: (entry?.url || "").trim(),
            caption: (entry?.caption || "").trim(),
            description: (entry?.description || "").trim(),
          }
    )
    .filter((entry) => Boolean(entry.url));
}

const POLAROID_TILTS = [
  "-rotate-[1.4deg] hover:rotate-0",
  "rotate-[1.3deg] hover:rotate-0",
  "-rotate-[0.9deg] hover:rotate-0",
  "rotate-[1.6deg] hover:rotate-0",
  "-rotate-[1.2deg] hover:rotate-0",
];

function ExperienceGalleryStrip({
  photos,
  titleLabel,
  onSelectPhoto,
}: {
  photos: ExperienceGalleryItem[];
  titleLabel: string;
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
    const step = first ? first.offsetWidth + 16 : 185;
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
    <div className="mt-5 pt-4 border-t border-slate-100 relative">
      {/* Subtle editorial header */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-indigo-600">
            FIELD NOTES
          </span>
          <span className="h-px w-5 bg-slate-300 shrink-0" />
          <span className="text-[11px] font-semibold text-slate-600 truncate">
            {titleLabel}
          </span>
          <span className="font-mono text-[10px] text-slate-400 shrink-0">
            ({String(photos.length).padStart(2, "0")})
          </span>
        </div>

        {(canLeft || canRight) && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              disabled={!canLeft}
              aria-label="Foto sebelumnya"
              className="w-7 h-7 rounded-full border border-slate-200/90 bg-white/90 hover:border-indigo-400 hover:text-indigo-600 text-slate-600 flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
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
              className="w-7 h-7 rounded-full border border-slate-200/90 bg-white/90 hover:border-indigo-400 hover:text-indigo-600 text-slate-600 flex items-center justify-center shadow-2xs transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Tactile Mini-Polaroid Scrapbook Ribbon */}
      <div
        ref={trackRef}
        onScroll={checkScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto py-2.5 px-1 no-scrollbar touch-pan-x [-webkit-overflow-scrolling:touch] ${
          isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {photos.map((photo, photoIdx) => {
          const tiltClass = POLAROID_TILTS[photoIdx % POLAROID_TILTS.length];
          return (
            <button
              key={`${photo.url}-${photoIdx}`}
              type="button"
              onClick={() => {
                if (!wasDraggedRef.current) onSelectPhoto(photoIdx);
              }}
              className={`group/photo relative w-[52vw] max-w-[172px] sm:w-[164px] shrink-0 snap-start bg-white p-1.5 pb-2 rounded-lg shadow-[0_6px_18px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5 hover:shadow-[0_12px_28px_rgba(79,70,229,0.14)] hover:ring-indigo-300/80 hover:-translate-y-1 transition-all duration-300 text-left cursor-pointer flex flex-col select-none ${tiltClass}`}
            >
              {/* Translucent minimalist masking tape accent at top center */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-indigo-200/60 backdrop-blur-[1px] -rotate-2 rounded-[2px] border border-white/60 shadow-2xs z-10"
              />

              {/* Clean unobstructed photo frame */}
              <div className="relative aspect-[4/3] w-full rounded-md bg-slate-100 overflow-hidden">
                <Image
                  src={photo.url}
                  alt={photo.caption || `Dokumentasi kegiatan ${photoIdx + 1}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 52vw, 164px"
                  className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105 pointer-events-none"
                />
              </div>

              {/* Polaroid bottom chin: handwritten caption + archival number */}
              <div className="mt-1.5 px-0.5 flex items-end justify-between gap-1.5">
                <p className="font-handwritten text-[14px] sm:text-[15px] text-slate-800 leading-[1.15] line-clamp-2">
                  {photo.caption || `Dokumentasi #${photoIdx + 1}`}
                </p>
                <span className="font-mono text-[8px] font-bold text-slate-400 shrink-0 pb-0.5">
                  {String(photoIdx + 1).padStart(2, "0")}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const OTHER_CERTS_PER_PAGE = 6;

function FeaturedCertStrip({
  certs,
  titleLabel,
  onSelectCert,
}: {
  certs: Cert[];
  titleLabel: string;
  onSelectCert: (cert: Cert) => void;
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
  }, [certs.length]);

  const scrollTrack = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(240, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || (!canLeft && !canRight)) return;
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

  const hasOverflow = canLeft || canRight;

  return (
    <div>
      <div className="flex items-center justify-center gap-2.5 mb-4">
        <span className="h-px w-7 bg-slate-300" />
        <span className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-indigo-600">
          {titleLabel}
        </span>
        <span className="font-mono text-xs text-slate-400">
          ({String(certs.length).padStart(2, "0")})
        </span>
        <span className="h-px w-7 bg-slate-300" />
      </div>

      <div className="relative">
        {/* Left / Right Floating Arrows (muncul otomatis saat jumlah kartu melebar/overflow) */}
        {hasOverflow && (
          <>
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              disabled={!canLeft}
              aria-label="Geser sertifikat unggulan ke kiri"
              className="hidden sm:flex absolute left-0 top-[42%] -translate-y-1/2 -translate-x-2 z-10 w-9 h-9 rounded-full border border-slate-200/90 bg-white/95 backdrop-blur-sm hover:border-indigo-400 hover:text-indigo-600 text-slate-700 items-center justify-center shadow-md transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              disabled={!canRight}
              aria-label="Geser sertifikat unggulan ke kanan"
              className="hidden sm:flex absolute right-0 top-[42%] -translate-y-1/2 translate-x-2 z-10 w-9 h-9 rounded-full border border-slate-200/90 bg-white/95 backdrop-blur-sm hover:border-indigo-400 hover:text-indigo-600 text-slate-700 items-center justify-center shadow-md transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}

        <div
          ref={trackRef}
          onScroll={checkScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`overflow-x-auto py-2.5 px-2 -mx-2 no-scrollbar touch-pan-x snap-x snap-mandatory [-webkit-overflow-scrolling:touch] ${
            hasOverflow ? (isDragging ? "cursor-grabbing snap-none" : "cursor-grab") : ""
          }`}
        >
          <div className="w-max min-w-full flex items-start justify-center gap-5 sm:gap-7">
            {certs.map((cert, idx) => {
              const tiltClass = POLAROID_TILTS[idx % POLAROID_TILTS.length];
              return (
                <button
                  key={cert.id || `${cert.title}-${idx}`}
                  type="button"
                  onClick={() => {
                    if (wasDraggedRef.current) return;
                    onSelectCert(cert);
                  }}
                  className={`group shrink-0 snap-center w-[215px] sm:w-[242px] text-left cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 focus:outline-none select-none ${tiltClass}`}
                >
                  {/* Compact warm-paper mat frame */}
                  <div className="bg-[#FAF9F6] p-1.5 rounded-xl border border-slate-200/90 shadow-[0_8px_22px_rgba(15,23,42,0.07)] group-hover:shadow-[0_14px_30px_rgba(79,70,229,0.12)] group-hover:border-indigo-300 transition-all">
                    <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-slate-100">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        draggable={false}
                        sizes="(max-width: 640px) 215px, 242px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Minimal 2-line editorial caption */}
                  <div className="mt-2.5 px-0.5 text-center">
                    <h4 className="font-editorial-serif text-[15px] sm:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug line-clamp-1">
                      {cert.title}
                    </h4>
                    <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-0.5">
                      <span className="truncate max-w-[165px]">{cert.issuer}</span>
                      <span className="text-slate-300 shrink-0">·</span>
                      <span className="font-mono text-slate-400 shrink-0">{cert.year}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact mobile/overflow arrows & hint */}
      {hasOverflow && (
        <div className="flex items-center justify-center gap-2 mt-2 sm:hidden">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            disabled={!canLeft}
            aria-label="Geser ke kiri"
            className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer active:scale-95"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider px-1">
            Geser
          </span>
          <button
            type="button"
            onClick={() => scrollTrack("right")}
            disabled={!canRight}
            aria-label="Geser ke kanan"
            className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer active:scale-95"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const { data } = usePortfolio();
  const displayItems = data.experiences && data.experiences.length > 0 ? data.experiences : workAndEducation;
  const displayCerts = (data.certificates && data.certificates.length > 0 ? data.certificates : certificates) as Cert[];

  // Pisahkan Sertifikat Unggulan vs Sertifikat Lainnya (Arsip)
  const hasExplicitFeaturedCert = displayCerts.some((c) => typeof c.featured === "boolean");
  const featuredCerts = hasExplicitFeaturedCert
    ? displayCerts.filter((c) => c.featured === true)
    : displayCerts.slice(0, 2);
  const otherCerts = hasExplicitFeaturedCert
    ? displayCerts.filter((c) => c.featured !== true)
    : displayCerts.slice(2);

  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);
  const [certZoomed, setCertZoomed] = useState<boolean>(false);
  const [otherCertPage, setOtherCertPage] = useState<number>(1);
  const [otherBadgeFilter, setOtherBadgeFilter] = useState<string>("ALL");

  const [selectedGallery, setSelectedGallery] = useState<GalleryModalState | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  const otherBadges = Array.from(
    new Set(otherCerts.map((c) => (c.badge || "").trim()).filter(Boolean))
  );
  const activeOtherFilter =
    otherBadgeFilter === "ALL" || otherBadges.includes(otherBadgeFilter) ? otherBadgeFilter : "ALL";
  const filteredOtherCerts =
    activeOtherFilter === "ALL"
      ? otherCerts
      : otherCerts.filter((c) => (c.badge || "").trim() === activeOtherFilter);

  const totalOtherPages = Math.max(1, Math.ceil(filteredOtherCerts.length / OTHER_CERTS_PER_PAGE));
  const currentOtherPage = Math.min(otherCertPage, totalOtherPages);
  const otherStartIdx = (currentOtherPage - 1) * OTHER_CERTS_PER_PAGE;
  const visibleOtherCerts = filteredOtherCerts.slice(
    otherStartIdx,
    otherStartIdx + OTHER_CERTS_PER_PAGE
  );

  const allOrderedCerts = [...featuredCerts, ...otherCerts];
  const selectedCertIndex = selectedCert
    ? allOrderedCerts.findIndex((c) => c.title === selectedCert.title && c.image === selectedCert.image)
    : -1;

  useEffect(() => {
    setIsZoomed(false);
  }, [selectedGallery?.index, selectedGallery?.role]);

  useEffect(() => {
    setCertZoomed(false);
  }, [selectedCert?.title, selectedCert?.image]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
        setSelectedGallery(null);
      } else if (selectedCert && allOrderedCerts.length > 1 && selectedCertIndex >= 0) {
        if (e.key === "ArrowRight") {
          setSelectedCert(allOrderedCerts[(selectedCertIndex + 1) % allOrderedCerts.length]);
        } else if (e.key === "ArrowLeft") {
          setSelectedCert(
            allOrderedCerts[(selectedCertIndex - 1 + allOrderedCerts.length) % allOrderedCerts.length]
          );
        }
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
                        onSelectPhoto={openGalleryAt}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Sertifikasi Terverifikasi — Unggulan & Arsip */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3 flex-1">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {t("exp.tab.certificates")}
              </h3>
              <div className="h-px flex-1 bg-slate-200" />
            </div>
            <span className="font-mono text-xs text-slate-400 shrink-0">
              {String(displayCerts.length).padStart(2, "0")} total
            </span>
          </div>

          {/* 2A. Sertifikat Unggulan — Centered Tactile Credential Strip (Bisa Geser Kiri/Kanan) */}
          {featuredCerts.length > 0 && (
            <div className={otherCerts.length > 0 ? "mb-9 sm:mb-11" : ""}>
              <FeaturedCertStrip
                certs={featuredCerts}
                titleLabel={t("exp.cert.featuredBadge")}
                onSelectCert={setSelectedCert}
              />
            </div>
          )}

          {/* 2B. Sertifikat Lainnya / Arsip — Ultra-Compact Index Ledger + Pagination */}
          {otherCerts.length > 0 && (
            <div className={featuredCerts.length > 0 ? "pt-7 border-t border-slate-200/80" : ""}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <h4 className="text-sm font-bold text-slate-800 tracking-tight">
                    {t("exp.cert.otherTitle")}
                  </h4>
                  <span className="font-mono text-xs text-slate-400">
                    ({String(otherCerts.length).padStart(2, "0")})
                  </span>
                </div>

                {/* Badge Filter Pills (hanya muncul jika lebih dari 4 item & lebih dari 1 kategori) */}
                {otherCerts.length > 4 && otherBadges.length > 1 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                    <button
                      type="button"
                      onClick={() => {
                        setOtherBadgeFilter("ALL");
                        setOtherCertPage(1);
                      }}
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                        activeOtherFilter === "ALL"
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
                      }`}
                    >
                      Semua
                    </button>
                    {otherBadges.map((badge) => (
                      <button
                        key={badge}
                        type="button"
                        onClick={() => {
                          setOtherBadgeFilter(badge);
                          setOtherCertPage(1);
                        }}
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                          activeOtherFilter === badge
                            ? "bg-slate-900 text-white"
                            : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
                        }`}
                      >
                        {badge}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-slate-200/70 md:divide-y-0">
                {visibleOtherCerts.map((cert, idx) => (
                  <button
                    key={cert.id || `${cert.title}-other-${idx}`}
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group w-full text-left py-2.5 md:border-b md:border-slate-200/70 flex items-center gap-3 hover:bg-white/75 px-2 -mx-2 rounded-lg md:rounded-none transition-colors cursor-pointer"
                  >
                    {/* Micro thumbnail */}
                    <div className="relative w-11 h-8 rounded-md overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="48px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Title + Issuer */}
                    <div className="min-w-0 flex-1">
                      <h5 className="text-[13px] sm:text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                        {cert.title}
                      </h5>
                      <p className="text-xs text-slate-500 truncate">
                        {cert.issuer}
                      </p>
                    </div>

                    {/* Year */}
                    <span className="font-mono text-xs text-slate-400 group-hover:text-indigo-600 transition-colors shrink-0">
                      {cert.year}
                    </span>
                  </button>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalOtherPages > 1 && (
                <div className="mt-5 pt-3 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-slate-400">
                    {otherStartIdx + 1}–{Math.min(otherStartIdx + OTHER_CERTS_PER_PAGE, filteredOtherCerts.length)} dari {filteredOtherCerts.length}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setOtherCertPage((p) => Math.max(1, p - 1))}
                      disabled={currentOtherPage <= 1}
                      aria-label="Halaman sebelumnya"
                      className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-indigo-400 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed active:scale-95"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                      </svg>
                    </button>

                    {Array.from({ length: totalOtherPages }, (_, i) => i + 1).map((pageNum) => {
                      const isActive = pageNum === currentOtherPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => setOtherCertPage(pageNum)}
                          aria-label={`Halaman ${pageNum}`}
                          aria-current={isActive ? "page" : undefined}
                          className={`min-w-8 h-8 px-2.5 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-slate-900 text-white shadow-xs"
                              : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setOtherCertPage((p) => Math.min(totalOtherPages, p + 1))}
                      disabled={currentOtherPage >= totalOtherPages}
                      aria-label="Halaman berikutnya"
                      className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-indigo-400 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed active:scale-95"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Editorial Warm-Paper Magazine Spread Viewer — Bukan modal hitam standar */}
      {selectedGallery && selectedGallery.photos[selectedGallery.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedGallery.role} - ${selectedGallery.organization}`}
          onClick={() => setSelectedGallery(null)}
          onTouchStart={handleGalleryTouchStart}
          onTouchEnd={handleGalleryTouchEnd}
          className="fixed inset-0 z-70 bg-[#FAF9F6]/94 backdrop-blur-2xl overflow-y-auto select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="min-h-full max-w-6xl mx-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col justify-between gap-6"
          >
            {/* Top Minimal Editorial Line */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/90">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] font-bold tracking-widest uppercase text-indigo-600 shrink-0">
                  ARCHIVE // {String(selectedGallery.index + 1).padStart(2, "0")}
                </span>
                <span className="h-3.5 w-px bg-slate-300 shrink-0" />
                <span className="text-xs font-semibold text-slate-600 truncate">
                  {selectedGallery.organization}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                aria-label="Tutup pratinjau"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-all cursor-pointer active:scale-95 shrink-0"
              >
                <span>Kembali</span>
                <span className="hidden sm:inline font-mono text-[10px] text-white/65 border-l border-white/20 pl-2">
                  ESC
                </span>
              </button>
            </div>

            {/* Main Split Magazine Spread (Photo 7 cols | Editorial Placard & Contact Sheet 5 cols) */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left: Frameless High-Impact Photo Stage with Click-to-Zoom */}
              <div className="lg:col-span-7 xl:col-span-8">
                <div
                  onClick={() => setIsZoomed((z) => !z)}
                  title={isZoomed ? "Klik untuk perkecil" : "Klik untuk zoom detail"}
                  className={`relative w-full aspect-[16/10] max-h-[65vh] rounded-3xl overflow-hidden bg-slate-900/5 border border-slate-200/90 shadow-[0_24px_70px_rgba(15,23,42,0.12)] transition-all ${
                    isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                >
                  <Image
                    key={selectedGallery.photos[selectedGallery.index].url}
                    src={selectedGallery.photos[selectedGallery.index].url}
                    alt={
                      selectedGallery.photos[selectedGallery.index].caption ||
                      `${selectedGallery.role} - foto ${selectedGallery.index + 1}`
                    }
                    fill
                    className={`object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isZoomed ? "scale-150" : "scale-100"
                    }`}
                    sizes="(max-width: 1024px) 95vw, 65vw"
                  />

                  {/* Subtle zoom status pill */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-mono backdrop-blur-md pointer-events-none">
                    {isZoomed ? "1.5x · Klik untuk reset" : "Klik foto untuk zoom"}
                  </div>
                </div>
              </div>

              {/* Right: Museum-Placard Editorial Info + Interactive Contact Sheet */}
              <div className="lg:col-span-5 xl:col-span-4 min-w-0 flex flex-col justify-between gap-6">
                <div className="space-y-4 sm:space-y-5">
                  {/* Animated Progress Indicator */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                      <span className="truncate">DOKUMENTASI KEGIATAN</span>
                      <span className="font-bold text-slate-900 shrink-0">
                        {String(selectedGallery.index + 1).padStart(2, "0")} /{" "}
                        {String(selectedGallery.photos.length).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{
                          width: `${((selectedGallery.index + 1) / selectedGallery.photos.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Expressive Editorial Serif Caption */}
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-[1.2] tracking-tight">
                    {selectedGallery.photos[selectedGallery.index].caption ||
                      `${t("exp.galleryTitle")} — ${selectedGallery.organization}`}
                  </h3>

                  {/* Optional Activity Description (only rendered when filled) */}
                  {selectedGallery.photos[selectedGallery.index].description && (
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed whitespace-pre-line">
                      {selectedGallery.photos[selectedGallery.index].description}
                    </p>
                  )}

                  {/* Minimal Placard Metadata */}
                  <dl className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80 text-xs">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Peran
                      </dt>
                      <dd className="font-semibold text-slate-800 mt-0.5">{selectedGallery.role}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Periode
                      </dt>
                      <dd className="font-semibold text-slate-800 mt-0.5">{selectedGallery.period}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Instansi / Organisasi
                      </dt>
                      <dd className="font-semibold text-indigo-600 mt-0.5">
                        {selectedGallery.organization}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Contact Sheet Grid + Prev/Next Controls */}
                {selectedGallery.photos.length > 1 && (
                  <div className="space-y-3.5 pt-4 border-t border-slate-200/80">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Contact Sheet ({selectedGallery.photos.length})
                      </span>
                      <div className="flex items-center gap-1.5">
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
                          className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-indigo-500 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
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
                          className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-indigo-500 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 gap-2 max-h-36 overflow-y-auto pr-1">
                      {selectedGallery.photos.map((p, i) => {
                        const isActive = i === selectedGallery.index;
                        return (
                          <button
                            key={`${p.url}-sheet-${i}`}
                            type="button"
                            onClick={() =>
                              setSelectedGallery((prev) => (prev ? { ...prev, index: i } : prev))
                            }
                            aria-label={`Pilih foto ${i + 1}`}
                            className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                              isActive
                                ? "border-indigo-600 ring-2 ring-indigo-600/20 opacity-100"
                                : "border-transparent opacity-55 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={p.url}
                              alt={p.caption || `Foto ${i + 1}`}
                              fill
                              className="object-cover"
                              sizes="90px"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Subtle bottom keyboard/gesture legend */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-200/70">
              <span>Klik foto untuk zoom detail · Geser atau pakai panah keyboard</span>
              <span className="font-mono hidden sm:inline">← / → / ESC</span>
            </div>
          </div>
        </div>
      )}

      {/* Warm-Paper Editorial Certificate Viewer */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-70 bg-[#FAF9F6]/94 backdrop-blur-2xl overflow-y-auto select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="min-h-full max-w-6xl mx-auto px-4 sm:px-8 py-5 sm:py-8 flex flex-col justify-between gap-6"
          >
            {/* Top Editorial Bar */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/90">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-indigo-600 shrink-0">
                  CREDENTIAL // {selectedCertIndex >= 0 ? String(selectedCertIndex + 1).padStart(2, "0") : "01"}
                </span>
                <span className="h-3.5 w-px bg-slate-300 shrink-0" />
                <span className="text-xs font-semibold text-slate-600 truncate">
                  {selectedCert.issuer}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau sertifikat"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-all cursor-pointer active:scale-95 shrink-0"
              >
                <span>Kembali</span>
                <span className="hidden sm:inline font-mono text-[10px] text-white/65 border-l border-white/20 pl-2">
                  ESC
                </span>
              </button>
            </div>

            {/* Split Editorial Spread */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-7 xl:col-span-8">
                <div
                  onClick={() => setCertZoomed((z) => !z)}
                  title={certZoomed ? "Klik untuk perkecil" : "Klik untuk zoom detail"}
                  className={`relative w-full aspect-[16/11] max-h-[66vh] rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_24px_70px_rgba(15,23,42,0.12)] transition-all ${
                    certZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                >
                  <Image
                    key={selectedCert.image}
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    fill
                    className={`object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      certZoomed ? "scale-150" : "scale-100"
                    }`}
                    sizes="(max-width: 1024px) 95vw, 65vw"
                  />
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[10px] font-mono backdrop-blur-md pointer-events-none">
                    {certZoomed ? "1.5x · Klik untuk reset" : "Klik foto untuk zoom"}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 xl:col-span-4 min-w-0 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span className="uppercase tracking-wider text-indigo-600 font-semibold">
                      {selectedCert.badge}
                    </span>
                    <span className="font-bold text-slate-900">{selectedCert.year}</span>
                  </div>

                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-[1.2] tracking-tight">
                    {selectedCert.title}
                  </h3>

                  {selectedCert.desc && (
                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {selectedCert.desc}
                    </p>
                  )}

                  <dl className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80 text-xs">
                    <div className="col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Penerbit
                      </dt>
                      <dd className="font-semibold text-slate-800 mt-0.5">{selectedCert.issuer}</dd>
                    </div>
                  </dl>
                </div>

                {allOrderedCerts.length > 1 && selectedCertIndex >= 0 && (
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/80">
                    <span className="font-mono text-xs text-slate-500">
                      {String(selectedCertIndex + 1).padStart(2, "0")} /{" "}
                      {String(allOrderedCerts.length).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCert(
                            allOrderedCerts[(selectedCertIndex - 1 + allOrderedCerts.length) % allOrderedCerts.length]
                          )
                        }
                        aria-label="Sertifikat sebelumnya"
                        className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-indigo-500 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCert(
                            allOrderedCerts[(selectedCertIndex + 1) % allOrderedCerts.length]
                          )
                        }
                        aria-label="Sertifikat berikutnya"
                        className="w-8 h-8 rounded-full border border-slate-300 bg-white hover:border-indigo-500 hover:text-indigo-600 text-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
