# Panduan Lengkap: Menjadi Warga Dunia (S.R.L Course)

File: `index.html` (seluruh situs) dan `Code.gs` (backend). Kerjakan berurutan.

## 1. Backend di Google Apps Script
1. Buka https://script.google.com → **Proyek baru**.
2. Hapus isi `Code.gs`, tempel seluruh isi `Code.gs` dari paket ini, lalu **Simpan**.
3. Pilih fungsi **setup** di bagian atas → **Run**.
4. Izinkan akses: pilih akun → Advanced → Go to project → Allow.
5. Buka **Execution log**, simpan tautan spreadsheet yang muncul.
6. **Deploy → New deployment** → ikon roda gigi → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Klik **Deploy**, salin **Web app URL** (berakhiran `/exec`).
8. Uji: buka URL itu di browser. Harus muncul `{"success":true,"message":"API aktif"}`.

## 2. Hubungkan frontend
1. Buat folder baru, misalnya `Documents\warga-dunia`.
2. Ekstrak ZIP ke sana. `index.html` harus langsung terlihat di folder itu.
3. Klik kanan `index.html` → Open with → Notepad.
4. Cari (Ctrl+F) `const GAS_URL = "";` dan isi:
   `const GAS_URL = "https://script.google.com/macros/s/xxxx/exec";`
5. Simpan (Ctrl+S). Klik dua kali `index.html`, masuk dengan nama uji.

## 3. Siapkan GitHub dan Git
1. Buat akun di https://github.com.
2. Pasang Git: https://git-scm.com/download/win (pengaturan bawaan).
3. Di GitHub: **+ → New repository**. Nama `warga-dunia`, pilih **Public**.
   **Jangan** centang README, .gitignore, atau license. Jika nama itu sudah dipakai repo lama, gunakan `warga-dunia-2`.

## 4. Unggah
Di folder yang berisi `index.html`, klik kanan → **Open Git Bash here**. Ketik `ls` dan pastikan `index.html` terlihat. Ganti nama, email, dan USERNAME:

```
git config --global user.name "Nama Anda"
git config --global user.email "email@anda.com"
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/warga-dunia.git
git push -u origin main
```
Jika muncul jendela login, masuk lewat browser. Jika diminta password, tempel **Personal Access Token**: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token → centang **repo**. Token tidak terlihat saat ditempel.

## 5. Aktifkan GitHub Pages
Repository → **Settings → Pages** → Source: **Deploy from a branch** → branch **main**, folder **/(root)** → **Save**. Tunggu 1–2 menit.

Alamat situs: `https://USERNAME.github.io/warga-dunia/`

## 6. Uji akhir
1. Buka alamat situs, masuk dengan nama.
2. Kerjakan satu kuis sampai selesai.
3. Buka spreadsheet: cek sheet Users, Progress, QuizResults, QuizHistory.
4. Coba di ponsel.

## 7. Memperbarui nanti
```
git add .
git commit -m "Perbarui"
git push
```
Jika `Code.gs` diubah: Deploy → Manage deployments → ikon pensil → Version: **New version** → Deploy.

## 8. Masalah umum
| Gejala | Solusi |
|---|---|
| "URL backend belum diisi" | Isi `GAS_URL`, simpan, commit, push |
| "Gagal: Failed to fetch" | Cek URL `/exec` dan akses **Anyone** |
| `remote origin already exists` | `git remote set-url origin URL-REPO` |
| `src refspec main does not match` | Jalankan `git add .` lalu `git commit` |
| Situs 404 | `index.html` harus di root repo; cek Settings → Pages |
| Tampilan lama | Ctrl+Shift+R |

## Catatan
- Tanpa password, nama yang sama membuka data yang sama. Pakai nama lengkap + kelas.
- Kunci jawaban ada di `index.html`, jadi gunakan untuk latihan, bukan ujian resmi.
