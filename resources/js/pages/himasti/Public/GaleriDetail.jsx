import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import PublicLayout from "../../../himasti/layouts/PublicLayout";
import { Lightbox } from "../../../himasti/components/SharedUI";
import { FigmaDetailBanner, FigmaDetailSection, FigmaPhotoBox } from "../../../himasti/components/FigmaDetail";

/** Detail Galeri Kegiatan persis prototype Figma (galeri-detail.html). */
export default function GaleriDetail({ album }) {
    const [lightboxIdx, setLightboxIdx] = useState(null);
    const fotos = album.foto || [];
    const photos = fotos.filter((f) => Boolean(f.image_url));

    return (
        <PublicLayout title={album.judul}>
            <FigmaDetailBanner
                gradientId="galeriDetWave"
                crumbs={[{ label: "Beranda", href: "/" }, { label: "Kabar", href: "/berita" }, { label: "Detail Galeri" }]}
                title="Galeri Kegiatan"
                subtitle="Dokumentasi foto kegiatan."
                action={
                    <Link href="/galeri" className="figma-prestasi-cta">
                        Kembali ke Galeri
                    </Link>
                }
            />

            <FigmaDetailSection>
                <div className="figma-akd-detail-card">
                    <div className="figma-akd-detail-head-meta">
                        <span className="figma-kabar-cat-pill">Dokumentasi</span>
                        <span>{album.tanggal_kegiatan}</span>
                        {album.divisi_nama && <span>&middot; {album.divisi_nama}</span>}
                    </div>

                    <h2>{album.judul}</h2>

                    {fotos.length === 0 ? (
                        <div className="empty">Belum ada foto dalam album ini.</div>
                    ) : (
                        <div className="figma-galeri-detail-grid">
                            {fotos.map((f) => {
                                const idx = photos.findIndex((p) => p.id === f.id);
                                return (
                                    <figure key={f.id} style={{ margin: 0 }}>
                                        <FigmaPhotoBox
                                            src={f.image_url}
                                            alt={f.keterangan || album.judul}
                                            label="[Foto kegiatan]"
                                            height={180}
                                            onClick={idx >= 0 ? () => setLightboxIdx(idx) : undefined}
                                        />
                                        {f.keterangan && (
                                            <figcaption style={{ fontSize: "12.5px", color: "#64748B", marginTop: "6px" }}>{f.keterangan}</figcaption>
                                        )}
                                    </figure>
                                );
                            })}
                        </div>
                    )}

                    <div style={{ marginTop: "8px" }}>
                        <Link href="/galeri" className="figma-evd-pill-btn">
                            Kembali ke Galeri
                        </Link>
                    </div>
                </div>
            </FigmaDetailSection>

            <Lightbox
                photos={photos}
                index={lightboxIdx}
                onClose={() => setLightboxIdx(null)}
                onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
            />
        </PublicLayout>
    );
}
