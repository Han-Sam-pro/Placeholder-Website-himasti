<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

class AkunPengurus extends Model
{
    protected $table = 'akun_pengurus';

    protected $fillable = [
        'nama', 'username', 'password_hash', 'peran', 'divisi_id',
        'status', 'gagal_login', 'dikunci_sampai',
    ];

    protected $hidden = ['password_hash'];

    protected $casts = [
        'gagal_login' => 'integer',
        'dikunci_sampai' => 'datetime',
    ];

    public function divisi(): BelongsTo
    {
        return $this->belongsTo(Divisi::class, 'divisi_id');
    }

    public function sedangDikunci(): bool
    {
        return $this->dikunci_sampai !== null && $this->dikunci_sampai->isFuture();
    }

    public function sisaMenitKunci(): int
    {
        if (! $this->sedangDikunci()) {
            return 0;
        }
        return max(1, (int) ceil(Carbon::now()->diffInSeconds($this->dikunci_sampai, false) / 60));
    }

    public function adalahKetuaDivisiPendidikan(): bool
    {
        return $this->peran === 'Ketua Divisi'
            && $this->divisi !== null
            && (bool) $this->divisi->pengelola_akademik;
    }

    /** Seluruh modul Panel Pengurus (urutan = urutan menu Figma). */
    public const MODUL = [
        'dashboard', 'profil_kepengurusan', 'anggota', 'proker', 'event',
        'verifikasi_bayar', 'berita_galeri', 'oprec', 'merchandise', 'akademik',
        'prestasi', 'kerja_sama', 'keuangan', 'pemira', 'aspirasi',
        'akun_pengurus', 'pengaturan_kontak', 'pengaturan_situs', 'log_aktivitas',
    ];

    /**
     * Hak MENGUBAH data (Create/Update/Delete) per modul — sesuai prototype Figma
     * "VIEW ADMIN per peran". Super Admin dapat mengedit semua modul.
     */
    public function bolehAkses(string $modul): bool
    {
        if ($this->status !== 'Aktif') {
            return false;
        }

        $p = $this->peran;

        return match ($modul) {
            'dashboard' => true,
            'profil_kepengurusan', 'anggota', 'oprec', 'merchandise', 'prestasi', 'kerja_sama', 'akun_pengurus', 'pengaturan_kontak', 'pengaturan_situs', 'log_aktivitas' => in_array($p, ['Super Admin', 'BPH', 'Bendahara'], true),
            'proker', 'event', 'berita_galeri' => in_array($p, ['Super Admin', 'BPH', 'Ketua Divisi', 'Bendahara'], true),
            'verifikasi_bayar', 'keuangan' => in_array($p, ['Super Admin', 'Bendahara'], true),
            'akademik' => in_array($p, ['Super Admin', 'BPH', 'Bendahara'], true) || $this->adalahKetuaDivisiPendidikan(),
            'pemira' => in_array($p, ['Super Admin', 'Panitia Pemira'], true),
            'aspirasi' => in_array($p, ['Super Admin', 'MPH'], true),
            default => $p === 'Super Admin',
        };
    }

    /**
     * Hak MELIHAT halaman modul. Sesuai prototype Figma, setiap pengurus aktif dapat
     * membuka semua halaman admin; modul yang tidak dapat diedit tampil dalam
     * Mode Hanya Lihat (tombol tulis disembunyikan dan ditolak di server).
     */
    public function bolehLihat(string $modul): bool
    {
        return $this->status === 'Aktif' && in_array($modul, self::MODUL, true);
    }

    /** Modul yang boleh DIEDIT oleh peran ini. */
    public function allowedModules(): array
    {
        return array_values(array_filter(self::MODUL, fn (string $m) => $this->bolehAkses($m)));
    }

    /** Modul yang boleh DIBUKA (lihat) oleh peran ini. */
    public function viewableModules(): array
    {
        return array_values(array_filter(self::MODUL, fn (string $m) => $this->bolehLihat($m)));
    }

    public function catatLog(string $modul, string $aktivitas, ?string $keterangan = null): void
    {
        LogAktivitas::create([
            'akun_id' => $this->id,
            'modul' => $modul,
            'aktivitas' => $aktivitas,
            'keterangan' => $keterangan,
            'waktu' => Carbon::now(),
        ]);
    }
}
