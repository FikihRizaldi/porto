import { NextResponse } from "next/server";
import { getPortfolioDataWithMeta, savePortfolioData } from "@/lib/portfolioStore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const meta = await getPortfolioDataWithMeta();
    const safeErr = (meta.dbError || "").replace(/[\r\n]+/g, " ").slice(0, 200);
    return NextResponse.json(meta.data, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Portfolio-Source": meta.source,
        ...(safeErr ? { "X-Db-Error": safeErr } : {}),
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    if (body && typeof body === "object" && body.profile) {
      const saved = await savePortfolioData(body);
      return NextResponse.json({
        message: "Portofolio berhasil disimpan permanen ke Supabase!",
        data: saved,
      });
    }
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Gagal menyimpan ke database Supabase." },
      { status: 503 }
    );
  }
}

export async function POST(req: Request) {
  return PUT(req);
}
