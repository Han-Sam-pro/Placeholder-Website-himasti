import React from "react";
import { useForm } from "@inertiajs/react";
import AdminLayout from "../../../himasti/layouts/AdminLayout";
import { WriteOnly, useCanEdit } from "../../../himasti/lib/adminAccess";

export default function PengaturanKontak({ fields = {}, values = {} }) {
    const initial = {};
    Object.keys(fields).forEach((key) => {
        initial[key] = values[key] || "";
    });

    const canEdit = useCanEdit();
    const form = useForm(initial);

    const submit = (e) => {
        e.preventDefault();
        form.post("/admin/pengaturan-kontak");
    };

    return (
        <AdminLayout title="Kontak & Media Sosial" pageTitle="Pengaturan Kontak & Media Sosial Publik">
            <form onSubmit={submit} className="card stack" style={{ maxWidth: "820px" }}>
                <h2>Pengaturan Alamat Sekretariat, Kontak &amp; Media Sosial</h2>
                <p className="muted">
                    Seluruh data di bawah ini langsung ditampilkan di footer dan halaman Kerja Sama &amp; Kontak. Kosongkan jika belum tersedia (tidak akan ditampilkan sebagai teks placeholder di publik).
                </p>

                {Object.entries(fields).map(([key, meta]) => (
                    <div key={key} className="field">
                        <label htmlFor={key}>{meta.label}</label>
                        <input
                            id={key}
                            disabled={!canEdit}
                            type={meta.type === "email" ? "email" : meta.type === "url" ? "url" : "text"}
                            placeholder={meta.placeholder || ""}
                            value={form.data[key] || ""}
                            onChange={(e) => form.setData(key, e.target.value)}
                        />
                        {meta.help && <span className="help">{meta.help}</span>}
                    </div>
                ))}

                <WriteOnly>
                    <button type="submit" className="btn btn-primary" disabled={form.processing} style={{ alignSelf: "flex-start" }}>
                        {form.processing ? "Menyimpan..." : "Simpan Pengaturan Kontak"}
                    </button>
                </WriteOnly>
            </form>
        </AdminLayout>
    );
}
