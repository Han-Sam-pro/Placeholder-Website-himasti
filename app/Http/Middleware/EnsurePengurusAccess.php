<?php

namespace App\Http\Middleware;

use App\Models\AkunPengurus;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

/**
 * Penegakan RBAC Server-Side untuk seluruh rute Panel Pengurus.
 */
class EnsurePengurusAccess
{
    public function handle(Request $request, Closure $next, ?string $modul = null): Response
    {
        $akunId = $request->session()->get('pengurus_id');
        if (! $akunId) {
            return redirect()->route('login', ['tab' => 'pengurus'])
                ->with('error', 'Silakan masuk menggunakan Akun Pengurus untuk mengakses Panel Pengurus.');
        }

        $akun = AkunPengurus::with('divisi')->find($akunId);
        if (! $akun || $akun->status !== 'Aktif') {
            $request->session()->forget('pengurus_id');
            return redirect()->route('auth.session_expired');
        }

        if ($modul !== null) {
            // Membaca (GET/HEAD): semua pengurus aktif boleh membuka halaman (Mode Hanya Lihat).
            // Menulis (POST/PUT/PATCH/DELETE): hanya peran yang memiliki hak edit modul.
            $bacaSaja = $request->isMethodSafe();
            $boleh = $bacaSaja ? $akun->bolehLihat($modul) : $akun->bolehAkses($modul);

            if (! $boleh) {
                if (! $bacaSaja) {
                    return back()->with('error', 'Mode Hanya Lihat: peran ' . $akun->peran . ' tidak dapat mengubah data pada modul ini.');
                }

                return Inertia::render('himasti/Auth/Forbidden', [
                    'pesan' => 'Peran Anda (' . $akun->peran . ') tidak memiliki hak akses ke modul ini.',
                ])->toResponse($request)->setStatusCode(403);
            }

            $request->attributes->set('pengurus_modul', $modul);
            $request->attributes->set('pengurus_boleh_edit', $akun->bolehAkses($modul));
        }

        $request->attributes->set('pengurus', $akun);

        return $next($request);
    }
}
