# APLIKASI-V
Layanan Karyawan
Pasang Backend (/exec):
Tempel Code.gs di Apps Script spreadsheet MASTER_DB_KARYAWAN
, atur Project Settings > Time zone ke Asia/Jakarta
.
Jalankan fungsi setupSheets() satu kali (otomatis membuat 10 sheet operasional beserta header-nya), lalu jalankan pasangTrigger() satu kali
.
Klik Deploy > Deployment baru > Aplikasi Web (Akses: Siapa saja), salin URL /exec ke variabel API_URL di index.html.
Untuk pembaruan di masa depan, wajib pilih Deploy > Kelola deployment > Edit > Versi baru agar URL /exec tidak berubah
.
Pasang Frontend (GitHub Pages):
Unggah index.html, manifest.json, sw.js, icon-192.png, icon-512.png, dan icon-maskable-512.png ke satu folder repo GitHub dengan huruf kecil semua
.
Aktifkan 2FA pada akun GitHub dan jangan pernah mengganti nama repo/akun setelah rilis
.
Uji Coba Sebelum Sebar:
Uji dengan 3–5 karyawan (staf, 1 Co.Leader, dan Manager HRD Feri Krisdianto
) untuk memastikan pendaftaran HP, GPS Kecamatan, unggah foto Drive, dan alur approval 2 tahap berjalan lancar
