import React from "react";
import { Link } from "@inertiajs/react";
import { ExternalLink } from "lucide-react";
import PublicLayout from "../../../himasti/layouts/PublicLayout";
import { FigmaDetailBanner, FigmaDetailSection, FigmaPhotoBox } from "../../../himasti/components/FigmaDetail";

/** Detail Prestasi persis prototype Figma (prestasi-detail.html). */
export default function PrestasiDetail({ prestasi }) {
    const judul = `${prestasi.capaian} — ${prestasi.nama_lomba}`;

    return (
        <PublicLayout title={judul}>
            <FigmaDetailBanner
                gradientId="prestasiDetWave"
                crumbs={[{ label: "Beranda", href: "/" }, { label: "Kabar", href: "/berita" }, { label: "Detail Prestasi" }]}
                title="Detail Prestasi"
                subtitle="Rincian capaian mahasiswa Informatika."
                action={
                    <Link href="/prestasi" className="figma-prestasi-cta">
                        Kembali ke Prestasi
                    </Link>
                }
            />

            <FigmaDetailSection>
                <article className="figma-akd-detail-card">
                    <div className="figma-akd-detail-head-meta">
                        <span className="figma-kabar-cat-pill">Prestasi</span>
                        <span>{prestasi.tahun || "-"}</span>
                        {prestasi.tingkat && <span>&middot; {prestasi.tingkat}</span>}
                    </div>

                    <h2>{judul}</h2>

                    <FigmaPhotoBox src={null} alt={judul} label="[Foto prestasi]" height={260} />

                    <div style={{ fontSize: "13.5px", fontWeight: 800, color: "#1E293B" }}>
                        Peraih: {prestasi.peraih}
                        {prestasi.angkatan ? ` · ${prestasi.angkatan}` : ""}
                    </div>

                    <p style={{ fontSize: "14px", color: "#556782", lineHeight: 1.7 }}>
                        {prestasi.peraih} meraih {prestasi.capaian} pada {prestasi.nama_lomba}
                        {prestasi.penyelenggara ? ` yang diselenggarakan oleh ${prestasi.penyelenggara}` : ""}
                        {prestasi.tingkat ? ` (tingkat ${prestasi.tingkat})` : ""}
                        {prestasi.tanggal ? `, ${prestasi.tanggal}` : ""}.
                    </p>

                    <div className="row" style={{ marginTop: "8px", gap: "10px" }}>
                        <Link href="/prestasi" className="figma-evd-pill-btn">
                            Kembali ke Prestasi
                        </Link>
                        {prestasi.link_bukti && (
                            <a href={prestasi.link_bukti} target="_blank" rel="noopener noreferrer" className="figma-prestasi-cta">
                                Lihat bukti <ExternalLink size={14} />
                            </a>
                        )}
                    </div>
                </article>
            </FigmaDetailSection>
        </PublicLayout>
    );
}
