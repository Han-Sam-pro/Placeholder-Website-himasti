import React from "react";
import { Link, router } from "@inertiajs/react";
import { ArrowDown, ArrowUp, CheckCircle2, Clock, Equal, Lock } from "lucide-react";
import PublicLayout from "../../../himasti/layouts/PublicLayout";
import { FigmaDetailBanner } from "../../../himasti/components/FigmaDetail";
import { formatRupiah, kasStatusBadge } from "../../../himasti/lib/format";

function KabarTabs() {
    return (
        <div className="figma-subtabs-wrap">
            <div className="figma-subtabs" role="tablist" aria-label="Subbagian Kabar">
                <Link href="/berita" className="figma-subtab" style={{ textDecoration: "none" }}>
                    Berita
                </Link>
                <Link href="/galeri" className="figma-subtab" style={{ textDecoration: "none" }}>
                    Galeri
                </Link>
                <Link href="/prestasi" className="figma-subtab" style={{ textDecoration: "none" }}>
                    Prestasi
                </Link>
                <span className="figma-subtab active" role="tab" aria-selected="true">
                    Keuangan
                </span>
            </div>
        </div>
    );
}

const CRUMBS = [{ label: "Beranda", href: "/" }, { label: "Keuangan" }];

/** Transparansi Keuangan persis prototype Figma: gerbang untuk pengunjung, ringkasan untuk anggota. */
export default function Keuangan({
    gerbang = false,
    diperbarui = null,
    periodeNama = null,
    ringkasan = {},
    periodeKasList = [],
    selectedPeriode = null,
    statusPerKelas = [],
    sudahBayarCount = 0,
    totalKelasAktif = 0,
    matriks = { tahun: new Date().getFullYear(), available_years: [], columns: [], rows: [] },
}) {

    if (gerbang) {
        return (
            <PublicLayout title="Transparansi Keuangan">
                <KabarTabs />
                <FigmaDetailBanner
                    gradientId="keuGateWave"
                    crumbs={CRUMBS}
                    title="Transparansi Keuangan"
                    subtitle="Ringkasan keuangan himpunan hanya dapat dilihat oleh anggota HIMASTI. Silakan masuk terlebih dahulu."
                    action={
                        <Link href="/login?tab=anggota" className="figma-prestasi-cta">
                            Masuk sebagai anggota
                        </Link>
                    }
                />
                <div style={{ background: "#FAFBFD" }}>
                    <section className="section" style={{ paddingTop: "36px", paddingBottom: "72px" }}>
                        <div className="container">
                            <div className="figma-keu-gate">
                                <span className="figma-keu-gate-icon" aria-hidden="true">
                                    <Lock size={22} />
                                </span>
                                <h2>Halaman ini khusus anggota HIMASTI</h2>
                                <p>Masuk dengan akun anggota untuk melihat ringkasan pemasukan, pengeluaran, dan sisa saldo himpunan.</p>
                                <div className="row" style={{ justifyContent: "center", gap: "12px" }}>
                                    <Link href="/login?tab=anggota" className="figma-evd-pill-btn">
                                        Masuk
                                    </Link>
                                    <button
                                        type="button"
                                        className="figma-prestasi-cta"
                                        onClick={() => (window.history.length > 1 ? window.history.back() : router.visit("/"))}
                                    >
                                        Kembali
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </PublicLayout>
        );
    }

    const gantiPeriodeKas = (id) => {
        router.get(
            "/keuangan",
            {
                periode_kas_id: id,
                tahun: matriks.tahun || undefined,
            },
            { preserveScroll: true }
        );
    };

    const gantiTahunMatriks = (th) => {
        router.get(
            "/keuangan",
            {
                periode_kas_id: selectedPeriode?.id || undefined,
                tahun: th,
            },
            { preserveScroll: true }
        );
    };

    const persenKelasBayar = totalKelasAktif > 0 ? Math.round((sudahBayarCount / totalKelasAktif) * 100) : 0;

    const kartu = [
        { label: "Total Pemasukan", value: ringkasan.total_pemasukan, desc: "Akumulasi seluruh kas masuk periode berjalan", icon: <ArrowDown size={16} />, tone: "in" },
        { label: "Total Pengeluaran", value: ringkasan.total_pengeluaran, desc: "Akumulasi seluruh kas keluar periode berjalan", icon: <ArrowUp size={16} />, tone: "out" },
        { label: "Sisa Saldo", value: ringkasan.saldo, desc: "Pemasukan dikurangi pengeluaran", icon: <Equal size={16} />, tone: "eq" },
    ];

    return (
        <PublicLayout title="Transparansi Keuangan">
            <KabarTabs />
            <FigmaDetailBanner
                gradientId="keuWave"
                crumbs={CRUMBS}
                title="Transparansi Keuangan"
                subtitle="Ringkasan keuangan himpunan untuk anggota HIMASTI. Rincian transaksi dikelola Bendahara dan tidak ditampilkan di sini."
                action={
                    <Link href="/" className="figma-prestasi-cta">
                        Kembali ke Beranda
                    </Link>
                }
            />

            <div style={{ background: "#FAFBFD" }}>
                <section className="section" style={{ paddingTop: "36px", paddingBottom: "72px" }}>
                    <div className="container stack" style={{ gap: "24px" }}>
                        <div className="figma-keu-kpi-grid">
                            {kartu.map((k) => (
                                <div key={k.label} className="figma-keu-kpi">
                                    <div className="figma-keu-kpi-head">
                                        <span className={`figma-keu-kpi-icon ${k.tone}`} aria-hidden="true">
                                            {k.icon}
                                        </span>
                                        <span>{k.label}</span>
                                    </div>
                                    <strong>{formatRupiah(k.value)}</strong>
                                    <small>{k.desc}</small>
                                </div>
                            ))}
                        </div>

                        <div className="figma-keu-note">
                            <strong>Khusus anggota HIMASTI</strong>
                            <span>
                                Terakhir diperbarui: {diperbarui || "-"} oleh Bendahara &middot; Periode: {periodeNama ? periodeNama.replace(/^Periode\s+/i, "") : "-"}. Angka bersifat
                                ringkasan keseluruhan, bukan rincian per transaksi.
                            </span>
                        </div>

                    <div className="card stack" style={{ gap: "20px", padding: "28px" }}>
                        <div className="row-between">
                            <div>
                                <h2>Status Uang Kas per Kelas</h2>
                                <p className="muted">
                                    Pencatatan uang kas dilakukan per kelas sebagai satu kesatuan (tanpa data individu anggota).
                                </p>
                            </div>
                            {periodeKasList.length > 0 && (
                                <div className="field" style={{ minWidth: "260px" }}>
                                    <label htmlFor="periode_kas_select">Pilih Bulan Kas</label>
                                    <select
                                        id="periode_kas_select"
                                        value={selectedPeriode?.id || ""}
                                        onChange={(e) => gantiPeriodeKas(e.target.value)}
                                    >
                                        {periodeKasList.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.nama} ({formatRupiah(p.nominal_per_kelas)}/kelas)
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        {!selectedPeriode ? (
                            <div className="empty">Belum ada periode uang kas yang dibuat oleh Bendahara.</div>
                        ) : (
                            <>
                                <div className="alert alert-info" style={{ marginBottom: 0 }}>
                                    <div className="row-between">
                                        <div>
                                            <strong>
                                                {sudahBayarCount} dari {totalKelasAktif} kelas sudah membayar kas bulan ini ({selectedPeriode.nama})
                                            </strong>
                                            <div style={{ fontSize: "14.5px", marginTop: "4px" }}>
                                                Nominal kas per kelas: <strong>{formatRupiah(selectedPeriode.nominal_per_kelas)}</strong>
                                                {selectedPeriode.tenggat_bayar && <> &middot; Tenggat bayar: <strong>{selectedPeriode.tenggat_bayar}</strong></>}
                                            </div>
                                        </div>
                                        <span className="badge badge-info">{persenKelasBayar}% Lunas</span>
                                    </div>
                                    <div style={{ marginTop: "10px", height: "10px", background: "#CFE0F5", borderRadius: "999px", overflow: "hidden" }}>
                                        <div style={{ width: `${persenKelasBayar}%`, height: "100%", background: "#2F5B96", borderRadius: "999px" }} />
                                    </div>
                                </div>

                                <div className="table-wrap">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th style={{ width: "60px", textAlign: "center" }}>No</th>
                                                <th>Kode Kelas</th>
                                                <th>Keterangan Kelas</th>
                                                <th>Status Pembayaran</th>
                                                <th>Tanggal Bayar</th>
                                                <th style={{ textAlign: "right" }}>Nominal Kas</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {statusPerKelas.map((k, idx) => {
                                                const lunas = k.status === "Sudah Bayar";
                                                return (
                                                    <tr key={k.kelas_id}>
                                                        <td style={{ textAlign: "center", fontWeight: 700 }}>{idx + 1}</td>
                                                        <td><strong style={{ color: "var(--ink)", fontSize: "16.5px" }}>{k.kode}</strong></td>
                                                        <td className="muted">{k.nama || `Kelas ${k.kode}`}</td>
                                                        <td>
                                                            <span className={`badge ${kasStatusBadge(k.status)}`}>
                                                                {lunas ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                                                                {k.status}
                                                            </span>
                                                        </td>
                                                        <td>{lunas ? <strong>{k.tanggal_bayar || "-"}</strong> : <span className="muted">Belum tercatat</span>}</td>
                                                        <td style={{ textAlign: "right", fontWeight: 800, color: lunas ? "#15803D" : "var(--muted)" }}>
                                                            {formatRupiah(k.nominal)}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Matriks Rekap Uang Kas (Tabel Rapi Full-Width) */}
                    {matriks.columns?.length > 0 && (
                        <div className="card stack" style={{ gap: "18px", padding: "28px" }}>
                            <div className="row-between">
                                <div>
                                    <h2>Matriks Rekap Uang Kas ({matriks.tahun})</h2>
                                    <p className="muted">Perbandingan status pembayaran seluruh kelas sepanjang tahun {matriks.tahun}.</p>
                                </div>
                                {matriks.available_years?.length > 1 && (
                                    <div className="field" style={{ minWidth: "160px" }}>
                                        <select value={matriks.tahun} onChange={(e) => gantiTahunMatriks(e.target.value)}>
                                            {matriks.available_years.map((y) => (
                                                <option key={y} value={y}>Tahun {y}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>
                            <div className="table-wrap">
                                <table>
                                    <thead>
                                        <tr>
                                            <th style={{ width: "60px", textAlign: "center" }}>No</th>
                                            <th style={{ minWidth: "140px" }}>Kelas</th>
                                            {matriks.columns.map((col) => (
                                                <th key={col.id} style={{ textAlign: "center", minWidth: "130px" }}>
                                                    {col.nama}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {matriks.rows.map((row, idx) => (
                                            <tr key={row.kelas_id}>
                                                <td style={{ textAlign: "center", fontWeight: 700 }}>{idx + 1}</td>
                                                <td><strong style={{ color: "var(--ink)" }}>{row.kode}</strong></td>
                                                {matriks.columns.map((col) => {
                                                    const st = row.sel?.[col.id] || "Belum Bayar";
                                                    return (
                                                        <td key={col.id} style={{ textAlign: "center" }}>
                                                            <span className={`badge ${kasStatusBadge(st)}`}>
                                                                {st === "Sudah Bayar" ? "Sudah Bayar" : "Belum Bayar"}
                                                            </span>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
