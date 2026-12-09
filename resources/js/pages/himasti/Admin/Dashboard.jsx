import React from "react";
import { Link, usePage } from "@inertiajs/react";
import AdminLayout from "../../../himasti/layouts/AdminLayout";

function formatJuta(nominal = 0) {
    const n = Number(nominal) || 0;
    const juta = n / 1_000_000;
    const teks = Number.isInteger(juta)
        ? String(juta)
        : juta.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `Rp ${teks} jt`;
}

const TAG_BIRU = { bg: "#E1E7FB", color: "#2540A6" };
const TAG_KUNING = { bg: "#FDECC8", color: "#9A5B07" };

/**
 * Isi dashboard per peran persis prototype Figma "VIEW ADMIN — [Peran] — Dashboard".
 * Setiap peran hanya melihat ringkasan & tugas miliknya sendiri.
 */
function kontenPerPeran(peran, s, divisiNama) {
    switch (peran) {
        case "Super Admin":
            return {
                kpi: [
                    { label: "Akun pengurus", value: s.akun_total ?? 0, href: "/admin/akun-pengurus" },
                    { label: "Peran aktif", value: s.peran_aktif ?? 0, href: "/admin/akun-pengurus" },
                    { label: "Ubah hak akses", value: s.perubahan_akun_30_hari ?? 0, href: "/admin/log-aktivitas" },
                    { label: "Periode aktif", value: s.periode_aktif_nama || "-", href: "/admin/profil-kepengurusan" },
                ],
                aksi: [
                    { tag: "AKUN", ...TAG_BIRU, text: `${s.akun_nonaktif ?? 0} akun pengurus nonaktif menunggu ditinjau`, href: "/admin/akun-pengurus" },
                    { tag: "LOG", ...TAG_KUNING, text: `${s.log_hari_ini ?? 0} aktivitas tercatat pada log hari ini`, href: "/admin/log-aktivitas" },
                    { tag: "SITUS", ...TAG_BIRU, text: `${s.situs_diubah_minggu_ini ?? 0} pengaturan situs diubah minggu ini`, href: "/admin/pengaturan-situs" },
                    {
                        tag: "PERIODE",
                        ...TAG_BIRU,
                        text: s.periode_aktif_nama ? `Periode kabinet aktif: ${s.periode_aktif_nama}` : "Belum ada periode kabinet aktif — perlu disiapkan",
                        href: "/admin/profil-kepengurusan",
                    },
                ],
                log: true,
            };
        case "BPH":
            return {
                kpi: [
                    { label: "Anggota aktif", value: s.anggota_aktif ?? 0, href: "/admin/anggota" },
                    { label: "Pengurus", value: s.pengurus_total ?? 0, href: "/admin/profil-kepengurusan" },
                    { label: "Proker berjalan", value: s.proker_berjalan ?? 0, href: "/admin/proker" },
                    { label: "Pendaftar oprec", value: s.oprec_total ?? 0, href: "/admin/oprec" },
                    { label: "Aspirasi terbuka", value: s.aspirasi_baru ?? 0, href: "/admin/aspirasi" },
                    { label: "Saldo kas", value: formatJuta(s.saldo), href: "/admin/keuangan" },
                ],
                aksi: [
                    { tag: "OPREC", ...TAG_BIRU, text: `${s.oprec_perlu_seleksi ?? 0} pendaftar baru perlu diseleksi berkas`, href: "/admin/oprec" },
                    { tag: "ASPIRASI", ...TAG_KUNING, text: `${s.aspirasi_lewat_2_hari ?? 0} aspirasi belum dibalas > 2 hari`, href: "/admin/aspirasi" },
                    { tag: "LPJ", ...TAG_KUNING, text: `${s.lpj_terlambat ?? 0} LPJ proker melewati tenggat 14 hari`, href: "/admin/proker" },
                    { tag: "EVENT", ...TAG_BIRU, text: `${s.bayar_pending ?? 0} bukti bayar pendaftar perlu diverifikasi`, href: "/admin/verifikasi-bayar" },
                    { tag: "STORE", ...TAG_BIRU, text: `${s.produk_perlu_update ?? 0} produk perlu diperbarui informasinya`, href: "/admin/merchandise" },
                    { tag: "KONTEN", ...TAG_BIRU, text: `${s.konten_menunggu ?? 0} artikel anggota menunggu review`, href: "/admin/berita-galeri" },
                ],
                proker: { judul: "Progres Proker per Divisi" },
            };
        case "Ketua Divisi":
            return {
                kpi: [
                    { label: "Pengurus", value: s.pengurus_total ?? 0, href: "/admin/profil-kepengurusan" },
                    { label: "Proker berjalan", value: s.proker_berjalan ?? 0, href: "/admin/proker" },
                ],
                aksi: [
                    { tag: "LPJ", ...TAG_KUNING, text: `${s.lpj_terlambat ?? 0} LPJ proker melewati tenggat 14 hari`, href: "/admin/proker" },
                    { tag: "KONTEN", ...TAG_BIRU, text: `${s.konten_menunggu ?? 0} artikel anggota menunggu review`, href: "/admin/berita-galeri" },
                ],
                proker: { judul: `Progres Proker Divisi Anda${divisiNama ? ` (${divisiNama})` : ""}` },
            };
        case "Bendahara":
            return {
                kpi: [{ label: "Saldo kas", value: formatJuta(s.saldo), href: "/admin/keuangan" }],
                aksi: [
                    { tag: "EVENT", ...TAG_BIRU, text: `${s.bayar_pending ?? 0} bukti bayar pendaftar perlu diverifikasi`, href: "/admin/verifikasi-bayar" },
                    { tag: "STORE", ...TAG_BIRU, text: `${s.produk_perlu_update ?? 0} produk perlu diperbarui informasinya`, href: "/admin/merchandise" },
                ],
            };
        case "MPH":
            return {
                kpi: [{ label: "Aspirasi terbuka", value: s.aspirasi_baru ?? 0, href: "/admin/aspirasi" }],
                aksi: [
                    { tag: "ASPIRASI", ...TAG_KUNING, text: `${s.aspirasi_lewat_2_hari ?? 0} aspirasi belum dibalas > 2 hari`, href: "/admin/aspirasi" },
                ],
            };
        case "Panitia Pemira":
            return {
                kpi: [{ label: "Kandidat terdaftar", value: s.kandidat_total ?? 0, href: "/admin/pemira" }],
                aksi: [
                    {
                        tag: "PEMIRA",
                        ...TAG_KUNING,
                        text: `${s.kandidat_belum_lengkap ?? 0} kandidat menunggu dilengkapi · hasil diumumkan setelah tanggal selesai`,
                        href: "/admin/pemira",
                    },
                ],
            };
        default:
            return { kpi: [], aksi: [] };
    }
}

export default function Dashboard({ summary = {}, prokerPerDivisi = [], logTerbaru = [], divisiNama = null }) {
    const { currentPengurus } = usePage().props;
    const konten = kontenPerPeran(currentPengurus?.peran, summary, divisiNama);

    return (
        <AdminLayout title="Dashboard Pengurus" pageTitle="Dashboard">
            <div className="stack" style={{ gap: "22px" }}>
                {/* 1. Ringkasan angka per peran */}
                {konten.kpi.length > 0 && (
                    <div className="adm-kpi-grid">
                        {konten.kpi.map((card) => (
                            <div key={card.label} className="adm-kpi-card">
                                <span className="adm-kpi-label">{card.label}</span>
                                <span className="adm-kpi-value">{card.value}</span>
                                <Link href={card.href} className="adm-kpi-link">
                                    Kelola &rarr;
                                </Link>
                            </div>
                        ))}
                    </div>
                )}

                {/* 2. Perlu Tindakan */}
                {konten.aksi.length > 0 && (
                    <section className="adm-card">
                        <h2 className="adm-card-title">Perlu Tindakan</h2>
                        <div className="adm-action-list">
                            {konten.aksi.map((act) => (
                                <div key={act.tag} className="adm-action-row">
                                    <span className="adm-action-tag" style={{ background: act.bg, color: act.color }}>
                                        {act.tag}
                                    </span>
                                    <span className="adm-action-text">{act.text}</span>
                                    <Link href={act.href} className="adm-action-open">
                                        Buka
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 3. Progres Proker (BPH: semua divisi · Ketua Divisi: divisinya sendiri) */}
                {konten.proker && (
                    <section className="adm-card">
                        <h2 className="adm-card-title">{konten.proker.judul}</h2>
                        <div style={{ overflowX: "auto" }}>
                            <table className="adm-table">
                                <thead>
                                    <tr>
                                        <th>DIVISI</th>
                                        <th>TOTAL</th>
                                        <th>SELESAI</th>
                                        <th>BERJALAN</th>
                                        <th>LPJ MASUK</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {prokerPerDivisi.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} style={{ textAlign: "center", color: "#64748B", padding: "22px" }}>
                                                Belum ada divisi pada periode aktif.
                                            </td>
                                        </tr>
                                    ) : (
                                        prokerPerDivisi.map((d) => (
                                            <tr key={d.id}>
                                                <td className="adm-td-strong">{d.nama}</td>
                                                <td>{d.total}</td>
                                                <td>{d.selesai}</td>
                                                <td>{d.berjalan}</td>
                                                <td>
                                                    {d.lpj_masuk}/{d.lpj_target}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* 4. Aktivitas Terbaru (Log) — khusus Super Admin */}
                {konten.log && (
                    <section className="adm-card">
                        <h2 className="adm-card-title">Aktivitas Terbaru (Log)</h2>
                        <div style={{ overflowX: "auto" }}>
                            <table className="adm-table">
                                <thead>
                                    <tr>
                                        <th>WAKTU</th>
                                        <th>PENGGUNA</th>
                                        <th>AKSI</th>
                                        <th>MODUL</th>
                                        <th>HASIL</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {logTerbaru.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} style={{ textAlign: "center", color: "#64748B", padding: "22px" }}>
                                                Belum ada aktivitas tercatat.
                                            </td>
                                        </tr>
                                    ) : (
                                        logTerbaru.map((l) => (
                                            <tr key={l.id}>
                                                <td className="adm-td-strong">{l.waktu}</td>
                                                <td>{l.pengurus}</td>
                                                <td>{l.aktivitas}</td>
                                                <td>{l.modul}</td>
                                                <td>Berhasil</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}
            </div>
        </AdminLayout>
    );
}
