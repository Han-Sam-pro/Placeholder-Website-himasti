import React from "react";
import { usePage } from "@inertiajs/react";

/**
 * Hak akses halaman admin saat ini (dikirim server lewat prop `adminAccess`).
 * Prototype Figma: modul yang tidak dapat diedit peran ini tetap bisa dibuka
 * dalam Mode Hanya Lihat — kontrol tulis disembunyikan (server juga menolak).
 */
export function useCanEdit() {
    const { adminAccess } = usePage().props;
    return adminAccess ? Boolean(adminAccess.canEdit) : true;
}

/** Tampilkan anak hanya bila peran saat ini boleh mengedit modul halaman ini. */
export function WriteOnly({ children }) {
    return useCanEdit() ? <>{children}</> : null;
}
