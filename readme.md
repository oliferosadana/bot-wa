# Project: WhatsApp to Google Drive Uploader Bot

Proyek ini bertujuan untuk membangun bot otomatisasi yang menerima kiriman gambar dari WhatsApp dan mengunggahnya ke Google Drive dengan struktur folder dinamis.

## Arsitektur Teknologi
* **WhatsApp Gateway:** Evolution API (Pihak ketiga).
* **Runtime:** Node.js / Python (Pilih salah satu).
* **Database (Optional):** Redis atau Local JSON untuk menyimpan state "Nama Folder Tujuan".
* **Cloud Storage:** Google Drive API (Service Account/OAuth2).

## Logika Struktur Folder (Hierarchy)
Bot harus mampu membuat folder secara otomatis jika belum tersedia dengan format:
`Root Folder` > `{Nomor_WhatsApp}` > `{Tahun}` > `{Bulan}` > `{Nama_Folder_Custom}` > `File_Gambar.jpg`

## Alur Kerja (User Flow)
1. User mengirim pesan teks berupa perintah untuk menentukan nama folder tujuan (contoh: `/setfolder Project_A`).
2. Bot menyimpan context nama folder tersebut berdasarkan nomor pengirim.
3. User mengirim gambar.
4. Bot mendeteksi:
   - Nomor WhatsApp pengirim.
   - Tahun & Bulan saat ini.
   - Folder tujuan yang telah diset sebelumnya.
5. Bot mengunduh media dari Evolution API dan mengunggahnya ke sub-folder terdalam di Google Drive.
6. Bot mengirim konfirmasi balik ke WhatsApp bahwa unggahan berhasil.

## Kebutuhan Fitur Dalam Kode
* **Webhook Handler:** Endpoint untuk menerima data kiriman (Payload) dari Evolution API.
* **Folder Checker:** Fungsi rekursif atau sekuensial untuk mengecek/membuat ID Folder di Google Drive (agar tidak terjadi duplikasi folder).
* **Media Downloader:** Fungsi untuk mengambil buffer gambar dari URL/Base64 yang disediakan Evolution API.
* **Google Drive Integration:** Menggunakan `googleapis` untuk upload media.

## Prompt Untuk Implementasi Kode
> "Buatkan kode [Node.js/Python] yang berfungsi sebagai webhook untuk Evolution API. Kode harus bisa menangkap pesan gambar, lalu mengunggahnya ke Google Drive. Gunakan logika folder: `[Nomor WA]/[Tahun]/[Bulan]/[Custom Folder Name]`. Pastikan kode menangani pembuatan folder secara otomatis jika ID folder belum ada (parent-child relationship). Sertakan cara integrasi Google Drive Service Account."