import React from "react";
import { Link, router, useForm, usePage } from "@inertiajs/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PublicLayout from "../../../himasti/layouts/PublicLayout";
import { FigmaDetailBanner } from "../../../himasti/components/FigmaDetail";

const HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const JENIS_SOAL = ["Soal UTS", "Soal UAS", "Soal Kuis", "Materi Kuliah", "Soal Praktikum"];

function KegiatanTabs() {
    return (
        <div className="figma-subtabs-wrap">
            <div className="figma-subtabs" role="tablist" aria-label="Subbagian Kegiatan">
                <Link href="/proker" className="figma-subtab" style={{ textDecoration: "none" }}>
                    Program Kerja
                </Link>
                <Link href="/event" className="figma-subtab" style={{ textDecoration: "none" }}>
                    Event
                </Link>
                <span className="figma-subtab active" role="tab" aria-selected="true">
                    Kalender Akademik
                </span>
            </div>
        </div>
    );
}

/** Formulir "Sumbang Soal atau Materi" (prototype Figma kalender.html) — dikirim ke Bank Soal Portal Anggota. */
function SumbangSoal() {
    const { currentAnggota } = usePage().props;
    const tahunIni = new Date().getFullYear();
    const form = useForm({ mata_kuliah: "", jenis: JENIS_SOAL[0], semester: "1", tahun: String(tahunIni), file: null, setuju: false });

    const submit = (e) => {
        e.preventDefault();
        if (!currentAnggota) {
            router.visit("/login?tab=anggota");
            return;
        }
        form.transform((d) => ({
            mata_kuliah: `${d.mata_kuliah.trim()} — ${d.jenis}`,
            semester: d.semester,
            tahun: d.tahun,
            file: d.file,
        }));
        form.post("/portal/akademik/bank-soal", {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset("mata_kuliah", "file", "setuju"),
        });
    };

    return (
        <form onSubmit={submit} className="figma-kal-sumbang">
            <h2>Sumbang Soal atau Materi</h2>
            {!currentAnggota && (
                <p className="figma-kal-sumbang-note">
                    Unggahan hanya untuk anggota HIMASTI yang sudah masuk. Soal tampil di Bank Soal setelah disetujui BPH atau Divisi Pendidikan.
                </p>
            )}
            <div className="figma-kal-sumbang-grid">
                <div className="field">
                    <label htmlFor="sumbang-mk">Mata kuliah *</label>
                    <input id="sumbang-mk" type="text" required placeholder="Algoritma & Pemrograman" value={form.data.mata_kuliah} onChange={(e) => form.setData("mata_kuliah", e.target.value)} />
                </div>
                <div className="field">
                    <label htmlFor="sumbang-jenis">Jenis *</label>
                    <select id="sumbang-jenis" value={form.data.jenis} onChange={(e) => form.setData("jenis", e.target.value)}>
                        {JENIS_SOAL.map((j) => (
                            <option key={j} value={j}>
                                {j}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="field">
                    <label htmlFor="sumbang-smt">Semester *</label>
                    <select id="sumbang-smt" value={form.data.semester} onChange={(e) => form.setData("semester", e.target.value)}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                            <option key={s} value={s}>
                                Semester {s}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="field">
                    <label htmlFor="sumbang-tahun">Tahun ajaran *</label>
                    <input id="sumbang-tahun" type="number" min="2015" max="2030" required value={form.data.tahun} onChange={(e) => form.setData("tahun", e.target.value)} />
                </div>
                <div className="field">
                    <label htmlFor="sumbang-file">Berkas (PDF) *</label>
                    <input id="sumbang-file" type="file" accept=".pdf" required onChange={(e) => form.setData("file", e.target.files[0])} />
                </div>
            </div>
            <label className="figma-kal-sumbang-check">
                <input type="checkbox" required checked={form.data.setuju} onChange={(e) => form.setData("setuju", e.target.checked)} />
                Berkas ini boleh dibagikan dan bukan materi yang dilarang dosen pengampu
            </label>
            {Object.values(form.errors).length > 0 && <div className="alert alert-danger">{Object.values(form.errors)[0]}</div>}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" className="figma-evd-pill-btn" disabled={form.processing}>
                    {currentAnggota ? (form.processing ? "Mengunggah..." : "Unggah") : "Masuk untuk Unggah"}
                </button>
            </div>
        </form>
    );
}

/** Kalender Akademik persis prototype Figma (kalender.html). */
export default function Kalender({ mode = "bulan", refDate, prevDate, nextDate, labelPeriode, cells = [] }) {
    const go = (nextMode, date) => {
        router.get("/kalender", { mode: nextMode, tanggal: date }, { preserveScroll: true });
    };

    return (
        <PublicLayout title="Kalender Akademik">
            <KegiatanTabs />
            <FigmaDetailBanner
                gradientId="kalWave"
                crumbs={[{ label: "Beranda", href: "/" }, { label: "Kalender Akademik" }]}
                title="Kalender Akademik"
                subtitle="Agenda akademik dan event HIMASTI yang sudah terbit. Terbuka untuk semua pengunjung."
            />

            <div style={{ background: "#FAFBFD" }}>
                <section className="section" style={{ paddingTop: "32px", paddingBottom: "72px" }}>
                    <div className="container stack" style={{ gap: "18px" }}>
                        <div className="figma-store-sec-head">
                            <div>
                                <h2>Kalender Informatika</h2>
                                <div className="figma-store-sec-sub">
                                    {labelPeriode} &middot; gabungan agenda akademik prodi dan kegiatan himpunan.
                                </div>
                            </div>
                            <div className="figma-akd-cal-legend">
                                <span className="figma-akd-leg-keg">Kegiatan</span>
                                <span className="figma-akd-leg-akd">Akademik</span>
                                <span className="figma-akd-leg-besar">Himpunan besar</span>
                            </div>
                        </div>

                        <div className="figma-kal-nav">
                            <div className="row" style={{ gap: "8px" }}>
                                <button type="button" className="figma-kal-nav-btn" onClick={() => go(mode, prevDate)} aria-label="Periode sebelumnya">
                                    <ChevronLeft size={15} /> Sebelumnya
                                </button>
                                <button type="button" className="figma-kal-nav-btn" onClick={() => go(mode, nextDate)} aria-label="Periode berikutnya">
                                    Berikutnya <ChevronRight size={15} />
                                </button>
                            </div>
                            <div className="row" style={{ gap: "6px" }} role="group" aria-label="Tampilan kalender">
                                <button type="button" className={`figma-pk-filter-pill ${mode === "bulan" ? "active" : ""}`} onClick={() => go("bulan", refDate)}>
                                    Bulanan
                                </button>
                                <button type="button" className={`figma-pk-filter-pill ${mode === "minggu" ? "active" : ""}`} onClick={() => go("minggu", refDate)}>
                                    Mingguan
                                </button>
                            </div>
                        </div>

                        <div style={{ overflowX: "auto" }}>
                            <div style={{ minWidth: "700px" }}>
                                <div className="figma-akd-cal-grid" style={{ marginBottom: "6px" }}>
                                    {HARI.map((h) => (
                                        <div key={h} className="figma-akd-cal-head">
                                            {h}
                                        </div>
                                    ))}
                                </div>
                                <div className="figma-akd-cal-grid">
                                    {cells.map((c) => (
                                        <div key={c.date} className={`figma-akd-cal-cell ${c.outOfMonth ? "out" : ""}`}>
                                            {!c.outOfMonth && (
                                                <>
                                                    <div className="figma-akd-cal-day">{c.day}</div>
                                                    {c.agendas?.map((a) => (
                                                        <span key={`ag-${a.id}`} className="figma-akd-cal-chip akademik" title={a.judul}>
                                                            {a.judul}
                                                        </span>
                                                    ))}
                                                    {c.events?.map((ev) => (
                                                        <Link key={`ev-${ev.id}`} href={`/event/${ev.id}`} className="figma-akd-cal-chip kegiatan" title={ev.judul}>
                                                            {ev.judul}
                                                        </Link>
                                                    ))}
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="figma-asp-footnote">Di ponsel, agenda ditandai garis warna; ketuk tanggal untuk melihat detail.</div>

                        <div style={{ marginTop: "28px" }}>
                            <SumbangSoal />
                        </div>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
