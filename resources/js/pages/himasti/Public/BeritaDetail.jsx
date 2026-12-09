import React from "react";
import { Link } from "@inertiajs/react";
import PublicLayout from "../../../himasti/layouts/PublicLayout";
import { FigmaDetailBanner, FigmaDetailSection, FigmaPhotoBox } from "../../../himasti/components/FigmaDetail";

/** Detail Berita persis prototype Figma (berita-detail.html). */
export default function BeritaDetail({ berita }) {
    const paragraf = String(berita.isi || "")
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    return (
        <PublicLayout title={berita.judul}>
            <FigmaDetailBanner
                gradientId="beritaDetWave"
                crumbs={[{ label: "Beranda", href: "/" }, { label: "Kabar", href: "/berita" }, { label: "Detail Berita" }]}
                title="Detail Berita"
                subtitle="Baca tulisan selengkapnya."
                action={
                    <Link href="/berita" className="figma-prestasi-cta">
                        Kembali ke Berita
                    </Link>
                }
            />

            <FigmaDetailSection>
                <article className="figma-akd-detail-card">
                    <div className="figma-akd-detail-head-meta">
                        <span className="figma-kabar-cat-pill">Berita</span>
                        <span>{berita.tanggal_terbit || "-"}</span>
                        {berita.divisi_nama && <span>&middot; {berita.divisi_nama}</span>}
                    </div>

                    <h2>{berita.judul}</h2>

                    <FigmaPhotoBox src={berita.image_url} alt={berita.judul} label="[Foto berita]" height={300} />

                    <div className="stack" style={{ gap: "10px", fontSize: "14.5px", lineHeight: 1.75, color: "#556782" }}>
                        {(paragraf.length > 0 ? paragraf : [berita.isi]).map((p, idx) => (
                            <p key={idx} style={{ whiteSpace: "pre-line" }}>
                                {p}
                            </p>
                        ))}
                    </div>

                    {berita.penulis_nama && (
                        <div style={{ fontSize: "13px", color: "#64748B" }}>Penulis: {berita.penulis_nama}</div>
                    )}

                    <div style={{ marginTop: "8px" }}>
                        <Link href="/berita" className="figma-evd-pill-btn">
                            Kembali ke Berita
                        </Link>
                    </div>
                </article>
            </FigmaDetailSection>
        </PublicLayout>
    );
}
