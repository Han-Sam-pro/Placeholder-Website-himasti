import React from "react";
import { Link } from "@inertiajs/react";

/**
 * Banner terang + gelombang kanan + tombol kembali (pola halaman "Detail …" di prototype Figma:
 * Detail Berita, Detail Prestasi, Galeri Kegiatan, Detail Produk, Transparansi Keuangan).
 */
export function FigmaDetailBanner({ crumbs = [], title, subtitle, action, gradientId = "figmaDetailWave" }) {
    return (
        <section className="figma-tentang-banner" style={{ paddingBottom: "58px" }}>
            <div className="figma-tentang-wave-right" aria-hidden="true">
                <svg viewBox="0 0 640 280" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#6D95CE" />
                            <stop offset="50%" stopColor="#355F9F" />
                            <stop offset="100%" stopColor="#162D68" />
                        </linearGradient>
                    </defs>
                    <path d="M158,0 C74,44 68,108 118,160 C158,200 94,242 108,280 L640,280 L640,0 Z" fill="#CFE0F5" opacity="0.95" />
                    <path d="M212,0 C130,44 124,110 174,162 C214,202 152,244 166,280 L640,280 L640,0 Z" fill={`url(#${gradientId})`} />
                </svg>
            </div>

            <div className="container figma-tentang-banner-inner">
                <div className="page-banner-crumb">
                    {crumbs.map((c, i) => (
                        <React.Fragment key={`${c.label}-${i}`}>
                            {i > 0 && <span>/</span>}
                            {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                        </React.Fragment>
                    ))}
                </div>
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
                {action}
            </div>

            <svg className="figma-event-banner-wave-bot" viewBox="0 0 1440 28" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,12 C280,0 560,26 920,14 C1180,5 1340,18 1440,10 L1440,28 L0,28 Z" fill="#FAFBFD" />
            </svg>
        </section>
    );
}

/** Area isi berlatar #FAFBFD dengan satu kartu putih (pola kartu detail Figma). */
export function FigmaDetailSection({ children }) {
    return (
        <div style={{ background: "#FAFBFD" }}>
            <section className="section" style={{ paddingTop: "36px", paddingBottom: "72px" }}>
                <div className="container">{children}</div>
            </section>
        </div>
    );
}

/** Kotak foto placeholder biru-kuning persis Figma ("[Foto …]") atau gambar asli bila ada. */
export function FigmaPhotoBox({ src, alt, label = "[Foto]", height = 260, onClick }) {
    return (
        <div
            className="figma-store-photo-box"
            style={{ height: `${height}px`, borderRadius: "14px", width: "100%", cursor: onClick ? "zoom-in" : undefined }}
            onClick={onClick}
            role={onClick ? "button" : undefined}
            tabIndex={onClick ? 0 : undefined}
            onKeyDown={onClick ? (e) => (e.key === "Enter" || e.key === " ") && onClick() : undefined}
        >
            {src ? (
                <img src={src} alt={alt} />
            ) : (
                <>
                    <span className="figma-pemira-photo-deco-yellow" aria-hidden="true" />
                    <span className="figma-pemira-photo-deco-blue" aria-hidden="true" />
                    <span style={{ position: "relative", zIndex: 2 }}>{label}</span>
                </>
            )}
        </div>
    );
}
