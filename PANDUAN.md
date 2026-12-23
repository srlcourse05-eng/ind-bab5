# Panduan Pemasangan
## A. Backend (Google Apps Script)
1. Buka script.google.com → Proyek baru → tempel isi Code.gs.
2. Pilih fungsi `setup` → Run → izinkan akses (sekali saja). Tautan spreadsheet ada di Log.
3. Deploy → New deployment → Web app. Execute as: **Me**, Who has access: **Anyone**. Salin URL `/exec`.
4. Jika Code.gs diubah: Deploy → Manage deployments → Edit → New version.

## B. Hubungkan
Ekstrak ZIP, buka `data.js`, isi `const GAS_URL = "URL /exec";`.

## C. GitHub Pages
Buat repository Public kosong di GitHub. Buka terminal di folder yang berisi `index.html`:
```
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
Saat diminta password, pakai Personal Access Token. Lalu Settings → Pages → Deploy from a branch → main / (root).

## D. Uji
Masuk dengan nama, kerjakan kuis, cek sheet QuizHistory.

## Catatan
- Tanpa password, siapa pun yang mengetik nama yang sama akan melihat data itu. Pakai nama lengkap + kelas.
- Kunci jawaban ada di data.js dan dapat dilihat siswa yang paham teknis. Cocok untuk latihan, bukan ujian resmi.
