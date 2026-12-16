"use client";

import { useEffect, useRef, useState } from "react";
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
    const step = first ? first.offsetWidth + 12 : 240;
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <div className="mt-5 pt-4 border-t border-slate-100">
      <div className="flex items-center justify-between gap-2 mb-3">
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
        className="flex items-stretch gap-3 overflow-x-auto pb-1 no-scrollbar snap-x snap-mandatory touch-pan-x [-webkit-overflow-scrolling:touch]"
      >
        {photos.map((photo, photoIdx) => (
          <button
            key={`${photo.url}-${photoIdx}`}
            type="button"
            onClick={() => onSelectPhoto(photoIdx)}
            className="group/photo w-[70vw] max-w-[235px] sm:w-[220px] shrink-0 snap-start rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50 hover:border-indigo-300 hover:shadow-md transition-all text-left cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
              <Image
                src={photo.url}
                alt={photo.caption || `Dokumentasi kegiatan ${photoIdx + 1}`}
                fill
                sizes="(max-width: 640px) 70vw, 220px"
                className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105"
              />
              <div className="absolute inset-0 bg-slate-900/0 group-hover/photo:bg-slate-900/15 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover/photo:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/90 text-slate-800 flex items-center justify-center shadow-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14zm0-10v6m-3-3h6" />
                  </svg>
                </span>
              </div>
            </div>
            {photo.caption && (
              <div className="px-3 py-2 bg-white border-t border-slate-100 flex-1">
                <p className="text-[11px] font-medium text-slate-600 line-clamp-2 leading-snug">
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
              const isSinglePhoto = gallery.length === 1;
              const isMultiPhoto = gallery.length >= 2;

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
                    {isSinglePhoto ? (
                      /* Layout khusus saat ada tepat 1 foto: split 2 kolom seimbang di desktop */
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                        <div className="lg:col-span-7">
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
                        </div>

                        <div className="lg:col-span-5">
                          <button
                            type="button"
                            onClick={() => openGalleryAt(0)}
                            className="group/photo w-full rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50 hover:border-indigo-300 hover:shadow-md transition-all text-left cursor-pointer block"
                          >
                            <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                              <Image
                                src={gallery[0].url}
                                alt={gallery[0].caption || `${item.role} - ${item.organization}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105"
                              />
                              <div className="absolute inset-0 bg-slate-900/0 group-hover/photo:bg-slate-900/15 transition-colors flex items-center justify-center">
                                <span className="opacity-0 group-hover/photo:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-white/95 text-slate-800 text-[11px] font-semibold shadow-sm">
                                  {t("exp.galleryHint")}
                                </span>
                              </div>
                            </div>
                            {gallery[0].caption && (
                              <div className="px-3.5 py-2.5 bg-white border-t border-slate-100">
                                <p className="text-xs font-medium text-slate-600 leading-snug">
                                  {gallery[0].caption}
                                </p>
                              </div>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Layout awal (0 foto = persis seperti semula; 2+ foto = tambah strip galeri horizontal di bawahnya) */
                      <>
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

                        {isMultiPhoto && (
                          <ExperienceGalleryStrip
                            photos={gallery}
                            titleLabel={t("exp.galleryTitle")}
                            photosLabel={t("exp.galleryPhotos")}
                            hintLabel={t("exp.galleryHint")}
                            onSelectPhoto={openGalleryAt}
                          />
                        )}
                      </>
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

      {/* Modal Preview Galeri Kegiatan Pengalaman */}
      {selectedGallery && selectedGallery.photos[selectedGallery.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedGallery.role} - ${selectedGallery.organization}`}
          onClick={() => setSelectedGallery(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-all duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 relative"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide truncate">
                    {selectedGallery.organization} · {selectedGallery.period}
                  </span>
                  {selectedGallery.photos.length > 1 && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {selectedGallery.index + 1} / {selectedGallery.photos.length}
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                  {selectedGallery.role}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                aria-label="Tutup galeri"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image viewer */}
            <div className="relative aspect-[16/10] w-full bg-slate-950/95 flex items-center justify-center">
              <Image
                src={selectedGallery.photos[selectedGallery.index].url}
                alt={
                  selectedGallery.photos[selectedGallery.index].caption ||
                  `${selectedGallery.role} - foto ${selectedGallery.index + 1}`
                }
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 800px"
              />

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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Footer caption + thumbnail dots */}
            <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedGallery.photos[selectedGallery.index].caption ||
                    `${t("exp.galleryTitle")} — ${selectedGallery.organization}`}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedGallery(null)}
                  className="self-end sm:self-auto px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-indigo-600 transition-colors shrink-0 cursor-pointer"
                >
                  Tutup
                </button>
              </div>

              {selectedGallery.photos.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
                  {selectedGallery.photos.map((p, i) => (
                    <button
                      key={`${p.url}-thumb-${i}`}
                      type="button"
                      onClick={() =>
                        setSelectedGallery((prev) => (prev ? { ...prev, index: i } : prev))
                      }
                      className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        i === selectedGallery.index
                          ? "border-indigo-600 ring-1 ring-indigo-600"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image src={p.url} alt={p.caption || `Foto ${i + 1}`} fill className="object-cover" sizes="56px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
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
