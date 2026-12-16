import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://onlbginwahcjjoqqkpwo.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Tidak ada file yang diunggah" }, { status: 400 });
    }

    const isPdf = file.type === "application/pdf" || file.name?.toLowerCase().endsWith(".pdf");
    const isImage =
      file.type?.startsWith("image/") || /\.(png|jpe?g|webp|gif|svg)$/i.test(file.name || "");

    if (!isPdf && !isImage) {
      return NextResponse.json(
        { error: "Format file tidak didukung. Gunakan file PDF atau gambar (PNG, JPG, WEBP)." },
        { status: 400 }
      );
    }

    if (!supabaseKey) {
      return NextResponse.json(
        { error: "Konfigurasi SUPABASE_SERVICE_ROLE_KEY belum tersedia di server." },
        { status: 503 }
      );
    }

    try {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const ext = file.name?.split(".").pop()?.toLowerCase() || (isPdf ? "pdf" : "png");
      const folder = isPdf ? "cv" : "images";
      const sanitizedName = file.name
        ? file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
        : `${Date.now()}.${ext}`;
      const fileName = isPdf
        ? `cv/CV_Muhamad_Fikih_Rizaldi.pdf`
        : `${folder}/${Date.now()}_${sanitizedName}`;

      const contentType =
        file.type || (isPdf ? "application/pdf" : `image/${ext === "jpg" ? "jpeg" : ext}`);

      const { error } = await supabase.storage
        .from("porto-files")
        .upload(fileName, buffer, {
          contentType,
          upsert: true,
        });

      if (error) {
        console.error("Supabase storage error:", error.message);
        return NextResponse.json(
          {
            error: `Gagal mengunggah ke Supabase Storage (${error.message}). Pastikan project Supabase sedang aktif / tidak di-pause.`,
          },
          { status: 503 }
        );
      }

      const { data: publicData } = supabase.storage
        .from("porto-files")
        .getPublicUrl(fileName);

      const finalUrl = isPdf
        ? `${publicData.publicUrl}?v=${Date.now()}`
        : publicData.publicUrl;

      return NextResponse.json({
        message: "File berhasil diunggah ke Supabase Storage",
        url: finalUrl,
      });
    } catch (storageErr: any) {
      console.error("Storage upload failed:", storageErr);
      return NextResponse.json(
        {
          error: `Gagal terhubung ke Supabase Storage (${storageErr?.message || "network error"}). Pastikan project Supabase sedang aktif / tidak di-pause.`,
        },
        { status: 503 }
      );
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
