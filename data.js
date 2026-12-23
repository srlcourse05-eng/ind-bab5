// GANTI dengan URL Web App Apps Script (berakhiran /exec)
const GAS_URL = "";
const P = [
["📖","Unsur Intrinsik Cerita","Cerita tentang teknologi dan belajar daring."],
["🔤","Kosakata, Singkatan, Akronim","Memahami istilah dunia digital."],
["⚖️","Fakta dan Opini","Membedakan informasi dalam teks."],
["📢","Fakta dan Opini dalam Iklan","Menjadi pembaca iklan yang cermat."],
["✉️","Surat Elektronik","Menulis surel dengan santun."],
["🔎","Kata Kunci","Mencari informasi di mesin pencari."],
["🌧️","Teks Eksplanasi","Menjelaskan proses secara runtut."],
["🎤","Presentasi & Asesmen Sumatif","Menyampaikan hasil tulisan."]];
// Ringkasan materi pertemuan 2–8
const RINGKAS = {
2:"Kosakata adalah perbendaharaan kata. Makna kata baru dapat dipahami dari konteks kalimat. Singkatan dibaca huruf demi huruf atau diucapkan lengkap (SD, KTP, PBB). Akronim dibaca sebagai satu kata (Posyandu, daring, luring).",
3:"Fakta adalah hal yang benar terjadi dan dapat dibuktikan. Opini adalah pendapat yang bisa berbeda tiap orang, sering memakai kata menurut saya, paling, atau sebaiknya.",
4:"Iklan bertujuan menawarkan atau mengajak. Unsurnya: judul, gambar, keterangan, dan ajakan. Fakta iklan dapat diperiksa (harga, isi). Opini iklan berupa pujian (paling hebat).",
5:"Surel adalah surat yang dikirim lewat internet. Bagiannya: penerima, subjek, salam pembuka, isi, salam penutup, nama pengirim. Gunakan bahasa sopan dan jaga kata sandi.",
6:"Mesin pencari membantu menemukan informasi. Pilih kata kunci yang singkat dan spesifik. Bandingkan beberapa sumber tepercaya agar tidak tertipu hoaks.",
7:"Teks eksplanasi menjelaskan proses suatu peristiwa. Struktur: pernyataan umum, deretan penjelas, interpretasi. Memakai konjungsi sebab-akibat (karena, sehingga) dan urutan (lalu, kemudian).",
8:"Presentasi adalah menyampaikan informasi secara lisan. Siapkan kerangka, berbicara jelas dan santun, tatap pendengar, dan hargai tanggapan."};
const CERITA = "Sore itu hujan deras di Surabaya. Rani duduk di ruang tamu, menatap laptop. Besok ia harus mengirim tugas lewat kelas daring, tetapi ia belum tahu cara mengunggahnya. Rani hampir menangis. Kakaknya, Dimas, berkata, “Coba baca petunjuknya pelan-pelan. Kakak temani.” Rani membaca, mencoba, dan gagal dua kali. Pada percobaan ketiga, tulisan “Tugas terkirim” muncul. Rani tersenyum lega. Esoknya, ketika Beni kesulitan, Rani dengan sabar mengajarinya.";
// [soal, jawaban benar, salah, salah, salah, pembahasan]  (opsi diacak saat tampil)
const SOAL = {1:[
["Apa tema cerita Rani?","Kegigihan belajar menggunakan teknologi","Liburan saat hujan","Lomba membuat laptop","Persaingan antarteman","Seluruh cerita berpusat pada usaha Rani mengunggah tugas."],
["Siapa tokoh utama cerita?","Rani","Dimas","Beni","Guru","Rani paling banyak diceritakan."],
["Watak Dimas adalah …","peduli dan sabar","pemarah","acuh tak acuh","sombong","Ia menawarkan diri menemani Rani."],
["Latar tempat saat Rani mengerjakan tugas adalah …","ruang tamu","perpustakaan","ruang kelas","taman","Tertulis: Rani duduk di ruang tamu."],
["Latar waktu awal cerita adalah …","sore hari","pagi hari","tengah malam","siang hari","Cerita dibuka dengan “Sore itu”."],
["Suasana saat tugas terkirim adalah …","lega","tegang","marah","sepi","Rani tersenyum lega."],
["Masalah dalam cerita muncul ketika …","Rani belum tahu cara mengunggah tugas","Beni datang bermain","laptop Dimas hilang","hujan berhenti","Itulah konflik yang harus diselesaikan."],
["Puncak perjuangan Rani terjadi saat ia …","mencoba lagi setelah gagal dua kali","menatap hujan","bertemu Beni","menutup laptop","Ketegangan memuncak sebelum percobaan ketiga."],
["Alur cerita Rani adalah …","maju","mundur","campuran","tanpa urutan","Peristiwa berjalan dari sore hingga esok hari."],
["Sudut pandang cerita ini adalah …","orang ketiga","orang pertama","orang kedua","penulis sebagai Rani","Pencerita menyebut nama tokoh dan kata “ia”."],
["Amanat cerita yang tepat adalah …","Jangan mudah menyerah dan mau saling membantu","Belajar daring selalu mudah","Tugas sebaiknya dikerjakan orang lain","Hindari memakai laptop","Terlihat dari usaha Rani dan bantuannya kepada Beni."],
["Unsur intrinsik adalah unsur yang …","membangun cerita dari dalam","berasal dari harga buku","ada di luar cerita","hanya berupa gambar","Contohnya tema, tokoh, alur, dan latar."],
["Cara pengarang menggambarkan watak tokoh disebut …","penokohan","latar","alur","tema","Penokohan menunjukkan sifat tokoh."],
["Mengapa Rani mau mengajari Beni?","Ia pernah mengalami kesulitan yang sama","Ia ingin dibayar","Ia disuruh laptop","Ia ingin mengejek","Pengalamannya menumbuhkan empati."],
["Jika Rani menyerah pada kegagalan pertama, kemungkinan …","tugasnya tidak terkirim","tugasnya terkirim sendiri","hujan berhenti","Beni menjadi guru","Tugas baru terkirim pada percobaan ketiga."],
["Sikapmu saat bingung memakai aplikasi belajar …","membaca petunjuk lalu bertanya","langsung menyerah","membanting gawai","memakai akun teman","Sikap ini meniru cara Rani dan Dimas."],
["“Coba baca petunjuknya pelan-pelan” menunjukkan Dimas …","membimbing","mengejek","melarang","memaksa","Ia memberi arahan dengan lembut."],
["Manfaat belajar daring dalam cerita adalah …","melatih keterampilan memakai teknologi","membuat hujan turun","menghapus semua tugas","membuat teman menjauh","Rani menjadi bisa mengunggah tugas."],
["Latar dalam cerita meliputi …","tempat, waktu, suasana","judul, harga, penerbit","tokoh, tema, amanat","salam, isi, penutup","Latar menjawab di mana, kapan, dan bagaimana suasananya."],
["Judul yang paling sesuai adalah …","Percobaan Ketiga Rani","Kapal di Lautan","Resep Kue Kakak","Juara Lari","Judul itu merangkum perjuangan Rani."]]};
// PERTEMUAN 2
const KARTU=[["SD","Sekolah Dasar (singkatan)"],["KTP","Kartu Tanda Penduduk (singkatan)"],["PBB","Perserikatan Bangsa-Bangsa (singkatan)"],["Posyandu","Pos Pelayanan Terpadu (akronim)"],["Daring","Dalam jaringan: terhubung internet (akronim)"],["Luring","Luar jaringan: tidak terhubung internet (akronim)"],["Aplikasi","Program untuk tugas tertentu (kosakata)"],["Informasi","Keterangan atau kabar (kosakata)"]];
const HALAMAN={2:[
`<p>Mengenal kata-kata di dunia digital.</p><div class="center hero">📱🔤💬</div>`,
`<h3>Pengetahuan Awal</h3><p><b>internet • daring • luring • aplikasi • informasi</b></p><ol><li>Apa arti daring dan luring?</li><li>Apakah singkatan sama dengan akronim?</li><li>Mengapa perlu memahami kosakata baru?</li></ol><textarea rows="3" placeholder="Tulis pendapatmu"></textarea>`,
`<h3>Tujuan</h3><ul><li>Menemukan makna kata baru dari konteks.</li><li>Membedakan dan memakai singkatan serta akronim.</li></ul>`,
`<h3>Materi</h3><p><b>Kosakata</b> adalah perbendaharaan kata. <b>Makna kata baru</b> dapat ditebak dari kata di sekitarnya, lalu diperiksa di kamus. Contoh: “Sinyal hilang, jadi rapat <i>daring</i> terputus.” Daring berkaitan dengan internet.</p><p><b>Singkatan</b> adalah bentuk pendek berupa huruf, dieja atau dibaca lengkap: SD, KTP, dll.</p><p><b>Akronim</b> adalah gabungan huruf atau suku kata yang dibaca sebagai satu kata: Posyandu, daring.</p><p><b>Penggunaan:</b> dalam tulisan resmi, tulis kepanjangannya saat pertama kali, misalnya Perserikatan Bangsa-Bangsa (PBB).</p>`,
`<h3>Kartu Kata (klik kartu)</h3><div class="grid">`+KARTU.map(k=>`<details><summary><b>${k[0]}</b></summary>${k[1]}</details>`).join("")+`</div>`,
`<h3>Rangkuman</h3><p>Pahami kata dari konteks. Singkatan umumnya dieja atau dibaca lengkap, sedangkan akronim dibaca seperti kata.</p>`]};
SOAL[2]=[
["Arti kosakata adalah …","perbendaharaan kata","susunan paragraf","tanda baca","jenis cerita","Kosakata adalah kumpulan kata yang dimiliki atau dipakai."],
["Daring merupakan kependekan dari …","dalam jaringan","dari ruang","data ringkas","daftar ruangan","Da(lam) (ja)ring(an)."],
["Luring berarti …","luar jaringan","luar ruangan","lupa sering","lurus miring","Lu(ar) (ja)ring(an)."],
["Kata yang termasuk akronim adalah …","Posyandu","KTP","SD","PBB","Posyandu dibaca sebagai satu kata."],
["Contoh singkatan adalah …","KTP","rudal","tilang","daring","KTP dieja huruf demi huruf."],
["Kepanjangan PBB pada “sidang PBB di New York” adalah …","Perserikatan Bangsa-Bangsa","Pajak Bumi dan Bangunan","Peraturan Baris-Berbaris","Persatuan Bulu Bangkis","Konteks sidang di New York menunjuk organisasi dunia."],
["KTP adalah …","Kartu Tanda Penduduk","Kartu Tanda Pelajar","Kertas Tanda Peserta","Kartu Tamu Penting","KTP adalah identitas resmi penduduk."],
["Perbedaan utama akronim dan singkatan adalah akronim …","dibaca seperti sebuah kata","selalu lebih panjang","tidak punya kepanjangan","hanya untuk nama kota","Akronim dilafalkan sebagai kata."],
["“Rani mengunduh materi agar bisa dibaca tanpa internet.” Arti mengunduh adalah …","mengambil data ke perangkat","menghapus data","mengirim surat pos","mencetak buku","Data diambil supaya tersimpan di perangkat."],
["“Unggah tugasmu agar guru dapat melihatnya.” Arti unggah adalah …","mengirim berkas ke internet","merobek kertas","menyembunyikan berkas","meminjam gawai","Guru melihat berkas yang sudah dikirim."],
["“Kata sandi harus dirahasiakan.” Kata sandi berarti …","kode untuk masuk akun","nama sekolah","judul cerita","alamat rumah","Ia melindungi akun."],
["Kepanjangan Puskesmas adalah …","Pusat Kesehatan Masyarakat","Pusat Kegiatan Siswa","Pusat Kesenian Masyarakat","Pusat Keamanan Desa","Puskesmas melayani kesehatan warga."],
["Tilang merupakan akronim dari …","bukti pelanggaran","tiket pulang","titik hilang","tindakan langsung","(Buk)ti pe(lang)garan."],
["Kegiatan yang dilakukan secara daring adalah …","rapat lewat panggilan video","membaca koran cetak","bermain lompat tali","menulis di papan tulis","Panggilan video memakai jaringan internet."],
["Internet di sekolah mati. Kegiatan yang tetap bisa dilakukan adalah …","diskusi luring di kelas","rapat daring","mencari di mesin pencari","mengirim surel","Diskusi luring tidak perlu jaringan."],
["Cara terbaik memahami kata yang asing adalah …","membaca konteks lalu memeriksa kamus","melewati seluruh teks","menebak tanpa membaca","mengganti asal","Konteks memberi petunjuk, kamus memastikan."],
["Penulisan yang jelas untuk laporan resmi adalah …","Sekolah Dasar (SD) kami mengadakan lomba.","Skul dsr kami ngadain lomba.","SeDe kami lomba.","s.d kami mengadakan lomba.","s.d. berarti sampai dengan, sehingga tidak sama dengan SD."],
["“Aplikasi ini memudahkan kami belajar.” Aplikasi berarti …","program di perangkat","alat tulis","ruang kelas","buku cetak","Aplikasi adalah perangkat lunak untuk tugas tertentu."],
["Kelompok yang seluruhnya akronim adalah …","daring, luring, rudal","SD, KTP, PBB","KTP, daring, SD","PBB, luring, KTP","Ketiganya dibaca sebagai kata."],
["Pesan “Bsk bw lp ya” membingungkan temanmu. Sikap tepat adalah …","menulis ulang dengan kata lengkap","menambah singkatan","mengirim berulang kali","menyalahkan teman","Singkatan buatan sendiri belum tentu dipahami."]];
