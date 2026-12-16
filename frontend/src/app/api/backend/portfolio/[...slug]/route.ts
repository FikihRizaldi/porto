import { NextResponse } from "next/server";
import { getPortfolioDataWithMeta, savePortfolioData } from "@/lib/portfolioStore";

export const dynamic = "force-dynamic";

async function loadFromSupabaseOrFail() {
  const meta = await getPortfolioDataWithMeta();
  if (meta.source !== "supabase") {
    throw new Error(
      `Database Supabase sedang tidak aktif / di-pause (${meta.dbError || "koneksi gagal"}). Perubahan ditolak agar data lama tidak tertimpa.`
    );
  }
  return meta.data;
}

export async function PUT(req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  try {
    const { slug } = await params;
    const path = slug.join("/");
    const body = await req.json().catch(() => ({}));
    const current = await loadFromSupabaseOrFail();

    if (path === "profile") {
      current.profile = { ...current.profile, ...body };
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Profil berhasil diperbarui!", data: saved });
    }

    if (path.startsWith("hero-cards")) {
      const cardIndex = parseInt(slug[1] || "0", 10);
      const cards = [...(current.heroCards || [])];
      const idx = cards.findIndex((c) => c.index === cardIndex);
      if (idx >= 0) {
        cards[idx] = { ...cards[idx], index: cardIndex, ...body };
      } else {
        cards.push({ index: cardIndex, ...body });
      }
      current.heroCards = cards;
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: `Kartu #${cardIndex} berhasil disimpan!`, data: saved });
    }

    if (path.startsWith("projects")) {
      const projId = parseInt(slug[1] || "0", 10);
      current.projects = (current.projects || []).map((p) =>
        p.id === projId || p.id === body.id ? { ...p, ...body } : p
      );
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Proyek berhasil diperbarui!", data: saved });
    }

    if (path.startsWith("skills")) {
      const skillId = parseInt(slug[1] || "0", 10);
      current.skillCategories = (current.skillCategories || []).map((s) =>
        s.id === skillId || s.id === body.id ? { ...s, ...body } : s
      );
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Kategori keahlian berhasil diperbarui!", data: saved });
    }

    if (path.startsWith("experience")) {
      const expId = parseInt(slug[1] || "0", 10);
      current.experiences = (current.experiences || []).map((e) =>
        e.id === expId || e.id === body.id ? { ...e, ...body } : e
      );
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Riwayat berhasil diperbarui!", data: saved });
    }

    if (path.startsWith("certificates")) {
      const certId = parseInt(slug[1] || "0", 10);
      current.certificates = (current.certificates || []).map((c) =>
        c.id === certId || c.id === body.id ? { ...c, ...body } : c
      );
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Sertifikat berhasil diperbarui!", data: saved });
    }

    if (path === "contact") {
      current.contact = { ...current.contact, ...body };
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Kontak berhasil diperbarui!", data: saved });
    }

    return NextResponse.json({ message: "OK" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
}

export async function POST(req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  try {
    const { slug } = await params;
    const path = slug.join("/");
    const body = await req.json().catch(() => ({}));
    const current = await loadFromSupabaseOrFail();

    if (path === "projects") {
      const newProj = { ...body, id: body.id || Date.now() };
      current.projects = [newProj, ...(current.projects || [])];
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Proyek berhasil ditambahkan!", id: newProj.id, data: saved });
    }

    if (path === "skills") {
      const newSkill = { ...body, id: body.id || Date.now() };
      current.skillCategories = [...(current.skillCategories || []), newSkill];
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Kategori keahlian berhasil ditambahkan!", id: newSkill.id, data: saved });
    }

    if (path === "experience") {
      const newExp = { ...body, id: body.id || Date.now() };
      current.experiences = [newExp, ...(current.experiences || [])];
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Riwayat berhasil ditambahkan!", id: newExp.id, data: saved });
    }

    if (path === "certificates") {
      const newCert = { ...body, id: body.id || Date.now() };
      current.certificates = [...(current.certificates || []), newCert];
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Sertifikat berhasil ditambahkan!", id: newCert.id, data: saved });
    }

    return NextResponse.json({ message: "OK" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  try {
    const { slug } = await params;
    const section = slug[0];
    const id = parseInt(slug[1] || "0", 10);
    const current = await loadFromSupabaseOrFail();

    if (section === "projects") {
      current.projects = (current.projects || []).filter((p) => p.id !== id);
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Proyek berhasil dihapus.", data: saved });
    }

    if (section === "skills") {
      current.skillCategories = (current.skillCategories || []).filter((s) => s.id !== id);
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Kategori keahlian berhasil dihapus.", data: saved });
    }

    if (section === "experience") {
      current.experiences = (current.experiences || []).filter((e) => e.id !== id);
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Riwayat berhasil dihapus.", data: saved });
    }

    if (section === "certificates") {
      current.certificates = (current.certificates || []).filter((c) => c.id !== id);
      const saved = await savePortfolioData(current);
      return NextResponse.json({ message: "Sertifikat berhasil dihapus.", data: saved });
    }

    return NextResponse.json({ message: "OK" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
}
