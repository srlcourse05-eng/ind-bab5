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
// PERTEMUAN 3
const BACA3="Banyak warga kini memakai ponsel untuk mencari informasi. Pedagang dapat menerima pesanan melalui aplikasi pesan. Siswa juga bisa mengikuti kelas daring. Menurut Pak Budi, belanja lewat ponsel adalah cara paling menyenangkan. Bu Sari berpendapat anak sebaiknya tidak memakai ponsel terlalu lama.";
const PILAH=[["Internet dapat digunakan untuk mencari informasi.","FAKTA"],["Internet teknologi paling menyenangkan di dunia.","OPINI"],["Surel dikirim melalui jaringan internet.","FAKTA"],["Menurutku, belajar daring lebih seru.","OPINI"],["Satu minggu terdiri atas tujuh hari.","FAKTA"],["Sebaiknya semua orang memakai laptop biru.","OPINI"]].map(k=>`<div class="card"><p>${k[0]}</p>${["FAKTA","OPINI"].map(j=>`<button onclick="this.parentNode.querySelector('b').textContent='${j===k[1]?"✅ Tepat!":"❌ Coba lagi"}'">${j}</button>`).join("")}<br><b></b></div>`).join("");
HALAMAN[3]=[
`<p>Mana yang bisa dibuktikan, mana yang pendapat?</p><div class="center hero">⚖️📰</div>`,
`<h3>Pengetahuan Awal</h3><ol><li>Internet dapat digunakan untuk mencari informasi.</li><li>Internet merupakan teknologi paling menyenangkan di dunia.</li></ol><p>Apa bedanya? Jelaskan alasanmu.</p><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Mengenali ciri fakta dan opini.</li><li>Menemukan fakta dan opini dalam paragraf.</li></ul>`,
`<h3>Materi</h3><p><b>Fakta</b>: hal yang benar ada atau terjadi. Cirinya dapat dibuktikan, bisa berisi angka, waktu, atau tempat.</p><p><b>Opini</b>: pendapat atau perasaan seseorang. Cirinya bisa berbeda antarorang, sering memakai <i>menurut saya, mungkin, sebaiknya, paling, sangat</i>.</p><p><b>Cara menemukan:</b> baca tiap kalimat, lalu tanyakan “Bisakah ini dibuktikan?” Kata penanda hanya petunjuk, tetap periksa isinya.</p>`,
`<h3>Bacaan: Ponsel di Sekitar Kita</h3><p>${BACA3}</p>`,
`<h3>Kelompokkan: FAKTA atau OPINI?</h3><div class="grid">${PILAH}</div>`,
`<h3>Rangkuman</h3><p>Fakta dapat dibuktikan. Opini adalah pendapat yang boleh berbeda.</p>`];
SOAL[3]=[
["Fakta adalah informasi yang …","dapat dibuktikan kebenarannya","selalu berupa pujian","hanya ada dalam dongeng","berdasarkan perasaan","Fakta dapat diperiksa."],
["Opini adalah …","pendapat seseorang","hasil pengukuran","tanggal kejadian","nama tempat","Opini berasal dari pikiran atau perasaan."],
["Kalimat fakta adalah …","Air membeku pada suhu 0 derajat Celsius.","Es krim adalah makanan terenak.","Hujan membuat hari membosankan.","Kucing hewan terlucu.","Titik beku air dapat diukur pada kondisi normal."],
["Kalimat opini adalah …","Pantai itu tempat terindah.","Indonesia berada di Asia Tenggara.","Satu jam ada 60 menit.","Surabaya berada di Jawa Timur.","Keindahan dinilai berbeda oleh tiap orang."],
["Kata yang sering menandai opini adalah …","menurut saya","pada tanggal","berjumlah","terletak di","Ungkapan itu menunjukkan pendapat."],
["Menurut bacaan, pedagang dapat …","menerima pesanan lewat aplikasi pesan","mengajar kelas daring","membuat ponsel","melarang belanja","Tertulis pada kalimat kedua."],
["Opini dalam bacaan adalah …","Belanja lewat ponsel paling menyenangkan.","Pedagang dapat menerima pesanan.","Siswa bisa mengikuti kelas daring.","Warga memakai ponsel mencari informasi.","Kata “paling menyenangkan” adalah penilaian Pak Budi."],
["Pendapat Bu Sari adalah …","anak sebaiknya tidak terlalu lama memakai ponsel","semua pedagang harus libur","kelas daring paling seru","ponsel tidak bisa mencari informasi","Ditandai kata berpendapat dan sebaiknya."],
["Gagasan yang dibahas bacaan adalah …","penggunaan ponsel dalam kehidupan","cara membuat ponsel","sejarah pasar","lomba antarsiswa","Semua kalimat membahas pemakaian ponsel."],
["Cara membuktikan “Perpustakaan buka pukul 08.00” adalah …","memeriksa jadwal resmi","menebak","bertanya apa warna kesukaan","melihat gambar kartun","Jadwal resmi adalah sumber yang dapat diperiksa."],
["Kalimat “Perpustakaan itu memiliki 500 buku” termasuk …","pernyataan fakta yang bisa diperiksa","ajakan","opini tentang keindahan","dialog dongeng","Jumlah buku dapat dihitung. Jika salah, pernyataannya keliru."],
["“Taman sekolah kami sangat nyaman.” Kalimat ini opini karena …","kenyamanan bergantung pada penilaian orang","menyebut sekolah","terlalu pendek","memakai huruf kapital","Orang lain bisa menilai berbeda."],
["Ubah “Buku itu paling bagus” menjadi fakta.","Buku itu memiliki 80 halaman.","Buku itu sangat memukau.","Aku suka buku itu.","Sebaiknya kamu membacanya.","Jumlah halaman dapat dihitung."],
["Pasangan fakta lalu opini yang tepat adalah …","Matahari terbit di timur. Pagi hari paling indah.","Aku suka apel. Apel paling enak.","Kucing lucu. Kucing berkaki empat.","Buku itu seru. Buku itu bagus.","Kalimat pertama dapat dibuktikan, kedua penilaian."],
["Temanmu berkata video populer pasti benar. Sikapmu …","memeriksa sumber tepercaya","langsung menyebarkan","menambah cerita","percaya karena banyak suka","Populer belum berarti benar."],
["Data: 20 dari 30 siswa memilih membaca. Kesimpulan yang sesuai adalah …","Lebih dari separuh siswa memilih membaca.","Semua siswa memilih membaca.","Membaca kegiatan terbaik.","Tidak ada yang memilih membaca.","20 lebih dari 15, yaitu separuh dari 30."],
["Kalimat yang memuat opini adalah …","Robot itu mungkin menjadi teman belajar terbaik.","Robot itu memakai baterai.","Robot itu memiliki dua roda.","Robot itu dinyalakan pukul 07.00.","Kata mungkin dan terbaik menandai pendapat."],
["Saat menyampaikan opini, sebaiknya kita …","memberi alasan dan bersikap santun","memaksa semua setuju","mengejek pendapat lain","mengarang bukti","Opini boleh berbeda."],
["“Ibu kota Prancis adalah London.” Pernyataan ini …","informasi keliru yang bisa diperiksa","fakta yang benar","opini tentang keindahan","saran","Ibu kota Prancis adalah Paris. Bisa diperiksa tidak berarti pasti benar."],
["Sebelum membagikan berita, pertanyaan terpenting adalah …","Apa sumber dan buktinya?","Apakah judulnya berwarna?","Apakah beritanya panjang?","Apakah fotonya besar?","Sumber dan bukti menentukan kepercayaan."]];
// PERTEMUAN 4 (merek dan produk fiktif)
const IKLAN=[["BelajarCeria: aplikasi belajar paling seru!","OPINI: kata “paling seru” adalah penilaian pembuat iklan."],["Tersedia 100 video pelajaran.","FAKTA: jumlah video bisa dihitung."],["Harga paket Rp25.000 per bulan.","FAKTA: harga bisa diperiksa."],["Belajarmu pasti terasa sangat menyenangkan.","OPINI: rasa senang tiap orang berbeda."],["Materi bisa diunduh untuk dibuka tanpa internet.","FAKTA: fitur ini bisa dicoba."],["Ayo, unduh sekarang!","AJAKAN (persuasif): bukan fakta maupun opini."]];
const BACA4="IKLAN — "+IKLAN.map(a=>a[0]).join(" ");
HALAMAN[4]=[
`<p>Menjadi pembaca iklan yang cermat.</p><div class="center hero">📢📱🛍️</div>`,
`<h3>Pengetahuan Awal</h3><div class="card center"><b>📱 BelajarCeria</b><p>Belajar di mana saja!</p></div><ol><li>Apa tujuan iklan?</li><li>Apakah semua isi iklan fakta?</li><li>Bagaimana membuktikannya?</li></ol><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Mengenali unsur dan tujuan iklan.</li><li>Membedakan fakta, opini, dan ajakan dalam iklan.</li></ul>`,
`<h3>Materi</h3><p><b>Iklan</b> adalah pesan untuk menawarkan barang atau jasa, atau mengajak orang melakukan sesuatu. <b>Fungsinya</b> memberi informasi dan memengaruhi.</p><p><b>Iklan yang baik:</b> jujur, jelas, singkat, menarik, santun.</p><p><b>Unsur:</b> judul, nama produk, gambar, keterangan, dan ajakan.</p><p><b>Kalimat persuasif</b> membujuk, misalnya “Ayo, coba!”.</p><p><b>Fakta</b> iklan dapat diperiksa (harga, jumlah, fitur). <b>Opini</b> berupa penilaian (terbaik, paling seru). Klaim yang tampak seperti fakta tetap perlu dicek.</p>`,
`<h3>Analisis Iklan: klik setiap bagian</h3><div class="card"><div class="center hero">📱📚</div>${IKLAN.map(a=>`<details><summary><b>${a[0]}</b></summary>${a[1]}</details>`).join("")}</div>`,
`<h3>Rangkuman</h3><p>Iklan bertujuan menawarkan atau mengajak. Periksa fakta, pertimbangkan opini, dan jangan terburu-buru mengikuti ajakan.</p>`];
SOAL[4]=[
["Tujuan utama iklan produk adalah …","menawarkan dan membujuk pembeli","menceritakan dongeng","mencatat daftar hadir","menguji siswa","Iklan produk ingin pembaca tertarik."],
["Unsur iklan yang berisi dorongan bertindak adalah …","ajakan","latar","tokoh","salam surat","Contohnya: unduh sekarang."],
["Kalimat persuasif adalah …","Yuk, hemat air mulai hari ini!","Air membeku pada 0 derajat.","Rapat dimulai pukul 08.00.","Botol itu berwarna biru.","Kata yuk mengajak pembaca."],
["Fakta dalam iklan BelajarCeria adalah …","tersedia 100 video pelajaran","aplikasi paling seru","belajar pasti sangat menyenangkan","ayo unduh sekarang","Jumlah video dapat dihitung."],
["Opini dalam iklan BelajarCeria adalah …","aplikasi belajar paling seru","harga Rp25.000 per bulan","materi bisa diunduh","tersedia 100 video","Seru adalah penilaian."],
["Biaya BelajarCeria selama 3 bulan adalah …","Rp75.000","Rp25.000","Rp50.000","Rp100.000","3 × Rp25.000 = Rp75.000."],
["Cara membuktikan jumlah video adalah …","memeriksa daftar video di aplikasi","melihat warna iklan","menghitung huruf iklan","menebak","Daftar video adalah buktinya."],
["Ciri iklan yang baik adalah …","jujur dan jelas","menjelekkan orang lain","menjanjikan hal mustahil","menyembunyikan harga penting","Pembaca berhak mendapat informasi benar."],
["“Susu Segar, rasanya terlezat!” Bagian opini adalah …","terlezat","susu","segar dalam nama produk","tanda seru","Kelezatan dinilai berbeda."],
["“Tas ini memiliki tiga kantong.” Kalimat ini …","fakta yang bisa diperiksa","opini","ajakan","sapaan","Kantong dapat dihitung."],
["“Segera daftar sebelum terlambat!” Fungsi kalimat ini …","mendesak pembaca bertindak","melaporkan cuaca","memberi data ukuran","menutup dongeng","Ini kalimat persuasif."],
["Iklan menulis “100% pasti juara”. Sikapmu …","ragu dan mencari bukti","langsung percaya","menyebarkan ke semua teman","membayar tanpa bertanya","Tidak ada produk yang menjamin semua orang juara."],
["Iklan layanan masyarakat bertujuan …","mengajak demi kepentingan bersama","menjual mainan","memamerkan kekayaan","mencari keuntungan toko","Misalnya ajakan menjaga kebersihan."],
["Contoh iklan layanan masyarakat adalah …","Buanglah sampah pada tempatnya!","Beli dua gratis satu!","Diskon sepatu 50%!","Ponsel baru tersedia!","Tidak menjual barang."],
["Harga awal Rp40.000 didiskon 25%. Harga akhirnya …","Rp30.000","Rp15.000","Rp35.000","Rp25.000","Diskon Rp10.000, sehingga Rp30.000."],
["Sebelum membeli lewat iklan daring, anak sebaiknya …","bertanya kepada orang tua","memberi kata sandi","mengirim foto KTP orang tua","membayar diam-diam","Orang dewasa membantu memeriksa keamanan."],
["Iklan “Gratis!” bertanda kecil “7 hari pertama”. Artinya …","setelah 7 hari mungkin harus membayar","gratis selamanya","tidak bisa dipakai","harga hanya 7 rupiah","Baca syarat dan ketentuan."],
["Gambar pada iklan berfungsi untuk …","memperjelas dan menarik perhatian","menggantikan semua bukti","menyembunyikan produk","membuat iklan sulit dibaca","Gambar membantu pesan, tetapi bukan bukti lengkap."],
["Slogan yang sesuai untuk perpustakaan digital adalah …","Ayo membaca, jelajahi dunia!","Tidur seharian saja!","Jangan buka buku!","Rahasiakan jam baca!","Mengajak membaca sesuai layanannya."],
["Kalimat iklan yang paling jujur dan dapat diperiksa adalah …","Kelas dibuka Senin pukul 15.00.","Kelas terhebat sejagat.","Semua pasti langsung pintar.","Tidak ada kelas seindah ini.","Hari dan jam dapat dicek."]];
// PERTEMUAN 5
const BACA5="Kepada: ibu.sari@contoh.sch.id | Subjek: Izin Mengumpulkan Tugas Besok | Yth. Ibu Sari, mohon izin mengumpulkan tugas Bahasa Indonesia besok pagi karena listrik di rumah padam. Atas perhatian Ibu, saya ucapkan terima kasih. Hormat saya, Dina (kelas 5)";
const KOLOM=["Kepada","Subjek","Salam pembuka","Isi pesan","Salam penutup","Nama pengirim"];
function kirimSurel(){
  const v=KOLOM.map((_,i)=>document.getElementById("e"+i).value.trim()), h=document.getElementById("hasilsurel");
  if(v.some(x=>!x)) return h.textContent="⚠️ Lengkapi semua kolom dulu.";
  if(!/^\S+@\S+\.\S+$/.test(v[0])) return h.textContent="⚠️ Alamat surel belum benar. Contoh: guru@contoh.sch.id";
  h.innerHTML=`<div class="card"><small>✅ Simulasi terkirim (tidak benar-benar dikirim)</small><p><b>Kepada:</b> ${esc(v[0])}<br><b>Subjek:</b> ${esc(v[1])}</p><hr><p>${v.slice(2).map(esc).join("</p><p>")}</p></div>`;
}
HALAMAN[5]=[
`<p>Berkirim pesan dengan santun dan aman.</p><div class="center hero">✉️💻🧒</div>`,
`<h3>Pengetahuan Awal</h3><ol><li>Pernahkah kamu mengirim pesan lewat internet?</li><li>Apa beda surat biasa dan surel?</li><li>Mengapa bahasa harus sopan?</li></ol><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Mengenali bagian surel.</li><li>Menulis surel yang santun dan aman.</li></ul>`,
`<h3>Materi</h3><p><b>Surel</b> (surat elektronik) adalah surat yang dikirim lewat internet. <b>Manfaatnya</b>: cepat, bisa melampirkan berkas, dan tersimpan.</p><p><b>Surat biasa</b> memakai kertas dan diantar; <b>surel</b> memakai perangkat dan jaringan.</p><p><b>Alamat surel</b>: nama@domain, contoh dina@contoh.id (tanpa spasi).</p><p><b>Bagian:</b> penerima (To), subjek, salam pembuka, isi, salam penutup, nama pengirim.</p><p><b>Langkah:</b> buka aplikasi surel → tulis baru → isi penerima dan subjek → tulis pesan → periksa → kirim.</p><p><b>Etika:</b> sopan, jelas, tidak memakai huruf kapital semua, tidak mengirim berulang.</p><p><b>Keamanan:</b> rahasiakan kata sandi, jangan buka tautan asing, jangan sebar data pribadi, minta pendampingan orang tua.</p>`,
`<h3>Contoh Surel</h3><p>${BACA5}</p>`,
`<h3>Simulasi Menulis Surel</h3>${KOLOM.map((k,i)=>i==3?`<textarea id="e3" rows="4" placeholder="${k}"></textarea>`:`<input id="e${i}" placeholder="${k}">`).join("<br>")}<br><button onclick="kirimSurel()">Kirim</button><div id="hasilsurel"></div>`,
`<h3>Rangkuman</h3><p>Surel yang baik punya penerima benar, subjek jelas, bahasa santun, dan pengirim yang jelas. Periksa sebelum mengirim.</p>`];
SOAL[5]=[
["Surel adalah singkatan bentuk dari …","surat elektronik","surat relawan","suara telepon","surat keliling","Surel: surat elektronik."],
["Surel dikirim melalui …","jaringan internet","burung merpati","kotak pos saja","pengeras suara","Surel membutuhkan jaringan."],
["Kolom “Kepada” diisi …","alamat surel penerima","judul pesan","salam penutup","kata sandi","Alamat menentukan tujuan."],
["Fungsi subjek adalah …","menunjukkan pokok pesan","menyimpan kata sandi","menutup surel","menghias layar","Penerima langsung tahu isinya."],
["Alamat surel yang penulisannya benar adalah …","dina@contoh.id","dina contoh id","dina@","@contoh","Ada nama, tanda @, dan domain."],
["Subjek pada contoh surel Dina adalah …","Izin Mengumpulkan Tugas Besok","Yth. Ibu Sari","Hormat saya","Listrik rumah","Tertulis setelah kata Subjek."],
["Alasan Dina meminta izin adalah …","listrik di rumah padam","lupa membeli buku","sedang berlibur","laptop dipinjam","Tertulis dalam isi surel."],
["Salam pembuka yang tepat untuk guru adalah …","Yth. Ibu Sari,","Woi, Bu!","Halo bro,","Eh, kamu!","Guru disapa dengan hormat."],
["Salam penutup yang santun adalah …","Hormat saya,","Sudah ya!","Cepat balas!","Dadah bro,","Sesuai untuk pesan resmi."],
["Urutan bagian surel yang tepat adalah …","salam pembuka, isi, salam penutup, nama","nama, isi, salam pembuka, penutup","isi, nama, penutup, pembuka","penutup, isi, pembuka, nama","Pesan dibuka, disampaikan, lalu ditutup."],
["Sebelum menekan kirim, kita sebaiknya …","memeriksa alamat dan isi","mematikan layar","menghapus subjek","menambah huruf kapital","Mencegah salah kirim."],
["Perbedaan surel dan surat pos adalah surel …","sampai lewat jaringan, umumnya lebih cepat","harus ditempel prangko","selalu ditulis tangan","tidak punya penerima","Surel dikirim secara digital."],
["Menulis SEMUA PESAN DENGAN KAPITAL dapat terkesan …","membentak","merendah","berbisik","bercerita","Kapital semua dianggap berteriak."],
["Kata sandi surel sebaiknya …","dirahasiakan dan dikelola bersama orang tua","dibagikan ke teman sekelas","ditulis dalam surel","dipasang di papan","Melindungi akun."],
["Surel asing menjanjikan hadiah dan meminta data. Kamu …","tidak mengklik dan melapor ke orang dewasa","mengisi semua data","meneruskan ke teman","mengirim kata sandi","Bisa jadi penipuan."],
["Subjek terbaik untuk menanyakan tugas IPA adalah …","Pertanyaan Tugas IPA Kelas 5","Penting!!!","Halo","Tolong dong","Jelas dan spesifik."],
["Berkas tugas yang disertakan dalam surel disebut …","lampiran","subjek","salam","alamat","Lampiran ditambahkan ke surel."],
["Temanmu belum membalas satu jam. Sikap yang baik …","menunggu dengan sabar","mengirim 30 surel","mengejeknya","menyebarkan namanya","Penerima punya kesibukan."],
["Isi surel izin yang paling jelas adalah …","Saya izin tidak hadir besok karena sakit.","Besok ya gitu.","Pokoknya tidak bisa.","Lihat saja nanti.","Menyebut maksud, waktu, dan alasan."],
["Informasi yang tidak pantas dikirim ke orang tak dikenal adalah …","alamat rumah","salam","ucapan terima kasih","judul buku","Alamat termasuk data pribadi."]];
// PERTEMUAN 6
const BACA6="Raka mendapat tugas tentang manfaat energi matahari. Ia mengetik kata kunci “manfaat energi matahari bagi kehidupan”. Ia membuka situs lembaga pendidikan, lalu membandingkannya dengan buku IPA. Sebuah pesan berantai menyebut panel surya bisa menghasilkan listrik tanpa cahaya apa pun. Raka tidak langsung percaya.";
// [topik, kata kunci tepat, pilihan lain, penjelasan]
const CARI=[["Manfaat energi matahari bagi kehidupan","manfaat energi matahari bagi kehidupan",["matahari","benda langit","cuaca"],"Memuat hal yang dicari: manfaat, energi matahari, dan kehidupan."],["Cara membuat kompos dari daun","cara membuat kompos daun",["daun","pohon besar","sampah"],"Menyebut kegiatan, hasil, dan bahan."],["Penyebab terjadinya pelangi","proses terjadinya pelangi",["warna","langit","hujan hari ini"],"Langsung mengarah ke prosesnya."]];
function cari(t,p){const c=CARI[t],h=document.getElementById("c"+t);h.textContent=p===c[1]?"✅ Tepat! "+c[3]:"❌ Hasilnya terlalu luas. Coba pilih kata kunci lain.";}
HALAMAN[6]=[
`<p>Mencari informasi dengan cermat.</p><div class="center hero">🔎💻👧</div>`,
`<h3>Pengetahuan Awal</h3><ol><li>Bagaimana kamu mencari informasi di internet?</li><li>Apakah kata yang makin panjang selalu lebih tepat?</li><li>Informasi mana yang bisa dipercaya?</li></ol><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Menentukan kata kunci yang tepat.</li><li>Memilih dan memeriksa sumber informasi.</li></ul>`,
`<h3>Materi</h3><p><b>Mesin pencari</b> adalah layanan untuk menemukan informasi di internet, misalnya Google dan Bing.</p><p><b>Kata kunci</b> adalah kata atau frasa pokok yang diketik. Pilih yang spesifik dan singkat. Terlalu umum menghasilkan terlalu banyak hal, terlalu panjang bisa menyulitkan.</p><p><b>Teknik:</b> tentukan topik, ambil kata penting, coba sinonim, gunakan tanda kutip untuk frasa persis.</p><p><b>Sumber tepercaya:</b> penulis atau lembaga jelas, ada tanggal dan bukti.</p><p><b>Cek hoaks:</b> waspadai judul heboh, bandingkan beberapa sumber, tanyakan guru atau orang tua sebelum menyebarkan.</p>`,
`<h3>Bacaan</h3><p>${BACA6}</p>`,
`<h3>Simulasi Mesin Pencari</h3>${CARI.map((c,t)=>`<div class="card"><b>🔎 Topik: ${c[0]}</b><br>${[c[2][0],c[1],c[2][1],c[2][2]].map(o=>`<button onclick="cari(${t},'${o}')">${o}</button>`).join("")}<p id="c${t}"></p></div>`).join("")}`,
`<h3>Rangkuman</h3><p>Gunakan kata kunci spesifik, pilih sumber jelas, dan periksa sebelum percaya.</p>`];
SOAL[6]=[
["Mesin pencari berfungsi untuk …","menemukan informasi di internet","mengisi daya ponsel","mencetak buku","mengunci layar","Ia mencari halaman sesuai kata kunci."],
["Contoh mesin pencari adalah …","Bing","kalkulator","senter","kamera","Bing adalah mesin pencari."],
["Kata kunci adalah …","kata pokok untuk mencari informasi","kata sandi akun","nama pengirim","judul lagu saja","Kata kunci mewakili hal yang dicari."],
["Kata kunci terbaik untuk tugas daur ulang botol plastik adalah …","cara daur ulang botol plastik","botol","barang di rumah","warna plastik","Spesifik menyebut kegiatan dan benda."],
["Mengapa “hewan” kurang tepat untuk mencari makanan penyu?","terlalu umum","terlalu panjang","bukan bahasa","mengandung angka","Gunakan “makanan penyu”."],
["Menurut bacaan, tugas Raka tentang …","manfaat energi matahari","jenis penyu","cara mengirim surel","harga panel","Tertulis pada kalimat pertama."],
["Setelah membuka situs pendidikan, Raka …","membandingkan dengan buku IPA","langsung menyalin","mengirim pesan berantai","menutup buku","Membandingkan sumber adalah cara memeriksa."],
["Sikap Raka terhadap pesan berantai tepat karena …","klaimnya perlu diperiksa","semua pesan pasti benar","pesannya pendek","ia tidak suka listrik","Panel surya memerlukan cahaya."],
["Sumber paling tepercaya untuk informasi gempa adalah …","situs resmi BMKG","komentar tanpa nama","pesan berantai","iklan mainan","BMKG lembaga resmi pemantau gempa."],
["Ciri yang patut dicurigai sebagai hoaks adalah …","judul heboh dan memaksa menyebarkan","mencantumkan sumber jelas","ada tanggal dan penulis","bisa dicek di sumber lain","Desakan menyebarkan adalah tanda waspada."],
["Tanda kutip pada kata kunci membantu mencari …","frasa yang persis","gambar berwarna saja","situs terbaru saja","nama pengguna","Mesin mencari susunan kata itu."],
["Apakah hasil paling atas pasti benar?","Tidak, sumbernya tetap harus diperiksa","Ya, selalu","Ya, jika ada gambar","Ya, jika judulnya panjang","Urutan bisa dipengaruhi iklan atau faktor lain."],
["Hasil pencarian terlalu banyak dan luas. Langkahmu …","menambah kata yang lebih spesifik","mematikan internet","mengetik satu huruf","membuka semua hasil","Kata tambahan mempersempit hasil."],
["Hasil pencarian tidak ditemukan. Kamu bisa …","memeriksa ejaan atau memakai sinonim","mengulang salah ketik","menyerah","mengisi data pribadi","Ejaan dan sinonim membantu."],
["Dua situs menulis angka berbeda. Tindakanmu …","mencari sumber resmi dan melihat tanggalnya","memilih angka terbesar","menebak","menjumlahkannya","Data bisa berbeda karena waktu atau sumber."],
["Gambar banjir viral tanpa keterangan sebaiknya …","dicek asal dan waktunya","langsung disebarkan","diberi judul sendiri","dianggap hari ini","Foto lama sering dipakai ulang."],
["Kata kunci untuk mencari resep sayur sehat anak …","resep sayur sehat untuk anak","enak","makan","dapur","Memuat kebutuhan yang jelas."],
["Iklan di hasil pencarian biasanya ditandai …","Bersponsor atau Iklan","Fakta","Kamus","Surel","Baca labelnya sebelum mengklik."],
["Situs meminta alamat rumah untuk melihat artikel. Kamu …","tidak mengisi dan bertanya kepada orang tua","mengisi lengkap","memberi data teman","memberi kata sandi","Jaga data pribadi."],
["Urutan pencarian yang baik adalah …","tentukan topik, pilih kata kunci, periksa sumber","sebarkan, baca, cari","klik acak, salin, tutup","salin, pilih topik, baca","Dimulai dari tujuan dan diakhiri pemeriksaan."]];
// PERTEMUAN 7
const BACA7="Hujan adalah peristiwa turunnya titik-titik air dari awan ke bumi. Mula-mula, panas matahari membuat air laut, sungai, dan danau menguap. Uap air naik, lalu mendingin sehingga mengembun menjadi titik air dan membentuk awan. Kemudian, titik air bergabung makin besar dan berat. Akhirnya, air jatuh sebagai hujan. Dengan demikian, air di bumi terus berputar dalam siklus.";
// geser dengan drag, atau tombol ▲ untuk layar sentuh
let geser;
const blok=(n,t)=>`<div class="card" draggable="true" data-n="${n}" ondragstart="geser=this" ondragover="event.preventDefault()" ondrop="this.parentNode.insertBefore(geser,this)"><button onclick="const c=this.parentNode;c.previousElementSibling&&c.parentNode.insertBefore(c,c.previousElementSibling)">▲</button> ${t}</div>`;
function cekSusun(){const u=[...document.querySelectorAll("#susun .card")].map(e=>e.dataset.n).join("");document.getElementById("hsl").textContent=u==="123"?"✅ Tepat! Pernyataan umum → deretan penjelas → interpretasi.":"❌ Belum tepat. Mulai dari pengenalan peristiwa.";}
HALAMAN[7]=[
`<p>Menjelaskan proses secara runtut.</p><div class="center hero">☀️💧☁️🌧️🌈</div>`,
`<h3>Pengetahuan Awal</h3><div class="card center"><details><summary>☀️ Tahap 1</summary>Air menguap</details><details><summary>☁️ Tahap 2</summary>Uap mengembun menjadi awan</details><details><summary>🌧️ Tahap 3</summary>Titik air jatuh sebagai hujan</details></div><ol><li>Mengapa hujan terjadi?</li><li>Bagaimana menjelaskannya secara runtut?</li><li>Apa bedanya dengan cerita?</li></ol><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Menemukan struktur teks eksplanasi.</li><li>Menulis teks eksplanasi sederhana.</li></ul>`,
`<h3>Materi</h3><p><b>Teks eksplanasi</b> menjelaskan bagaimana dan mengapa suatu peristiwa alam, sosial, atau teknologi terjadi. <b>Tujuannya</b> memberi pemahaman.</p><p><b>Ciri:</b> berdasarkan fakta, runtut, memakai istilah yang tepat.</p><p><b>Struktur:</b> pernyataan umum, deretan penjelas, interpretasi (boleh ada).</p><p><b>Konjungsi kausalitas:</b> karena, sebab, sehingga, oleh karena itu. <b>Kronologis:</b> mula-mula, lalu, kemudian, akhirnya.</p><p><b>Langkah menulis:</b> pilih peristiwa → cari informasi → buat urutan → tulis → periksa.</p>`,
`<h3>Contoh Fenomena Alam: Hujan</h3><p>${BACA7}</p><h3>Contoh Teknologi: Pengiriman Surel</h3><p>Surel adalah pesan digital. Mula-mula pengirim menulis pesan. Kemudian pesan dikirim lewat jaringan ke server. Akhirnya penerima membukanya. Karena itu, pesan dapat sampai dengan cepat.</p>`,
`<h3>Susun Struktur Teks (seret atau tekan ▲)</h3><div id="susun">${blok(3,"Jadi, pelangi menunjukkan bahwa cahaya matahari terdiri atas beragam warna.")}${blok(2,"Cahaya matahari memasuki tetes air, dibiaskan, dipantulkan, lalu keluar sehingga warnanya terurai.")}${blok(1,"Pelangi adalah lengkungan warna yang tampak di langit.")}</div><button onclick="cekSusun()">Periksa</button><p id="hsl"></p>`,
`<h3>Ayo Menulis</h3><p>Pilih satu peristiwa, lalu tulis pernyataan umum, penjelasan, dan penutup. Tulisan tersimpan di perangkat ini.</p><textarea rows="8" oninput="try{localStorage.setItem('tulis_'+user,this.value)}catch(e){}" id="tulis"></textarea><button onclick="try{document.getElementById('tulis').value=localStorage.getItem('tulis_'+user)||''}catch(e){}">Buka tulisan tersimpan</button>`,
`<h3>Rangkuman</h3><p>Teks eksplanasi menjelaskan proses secara runtut dengan pernyataan umum, deretan penjelas, dan interpretasi.</p>`];
SOAL[7]=[
["Teks eksplanasi bertujuan …","menjelaskan proses terjadinya sesuatu","menawarkan barang","menghibur dengan tokoh khayalan","mengundang ke pesta","Eksplanasi menjawab mengapa dan bagaimana."],
["Bagian pertama teks eksplanasi adalah …","pernyataan umum","interpretasi","salam penutup","amanat","Ia mengenalkan peristiwa."],
["Deretan penjelas berisi …","urutan proses atau sebab-akibat","ajakan membeli","daftar tokoh","salam","Di sinilah proses diuraikan."],
["Interpretasi adalah …","simpulan atau tanggapan penutup","pengenalan awal","daftar kata sulit","judul","Letaknya di akhir dan boleh tidak ada."],
["Menurut bacaan, air menguap karena …","panas matahari","angin malam","salju","tanah kering","Tertulis pada kalimat kedua."],
["Setelah uap air naik, ia …","mendingin lalu mengembun","langsung menjadi tanah","menjadi batu","hilang selamanya","Pendinginan menyebabkan pengembunan."],
["Kalimat pernyataan umum pada bacaan adalah …","Hujan adalah turunnya titik air dari awan.","Akhirnya air jatuh.","Uap air naik.","Titik air bergabung.","Kalimat pertama mengenalkan hujan."],
["Konjungsi kausalitas adalah …","sehingga","lalu","mula-mula","akhirnya","Sehingga menunjukkan akibat."],
["Konjungsi kronologis adalah …","kemudian","karena","sebab","oleh karena itu","Kemudian menunjukkan urutan."],
["“Jalan licin … hujan turun.” Kata yang tepat …","karena","kemudian","atau","meskipun tidak","Hujan adalah penyebab."],
["Urutan siklus yang benar …","menguap, mengembun, hujan","hujan, mengembun, mencair batu","mengembun, menguap, hilang","hujan, membeku, padam","Sesuai bacaan."],
["Perbedaan eksplanasi dan cerita adalah eksplanasi …","berdasarkan fakta tentang proses","harus punya tokoh khayalan","selalu memiliki konflik","berisi amanat dongeng","Fokusnya penjelasan fakta."],
["Judul yang cocok untuk teks eksplanasi …","Proses Terjadinya Pelangi","Petualangan Si Kancil","Ayo Beli Payung","Surat untuk Ibu","Menunjukkan proses."],
["Jika matahari tidak memanaskan air, kemungkinan …","penguapan sangat berkurang","hujan makin deras","awan selalu bertambah","air makin cepat menguap","Panas mendorong penguapan."],
["Mengapa jemuran cepat kering saat panas?","air pada kain lebih cepat menguap","kain menyerap hujan","air berubah menjadi tanah","matahari menambah air","Penerapan konsep penguapan."],
["Langkah pertama menulis eksplanasi …","menentukan peristiwa","menulis simpulan","mempresentasikan","mencetak sampul","Topik ditentukan dahulu."],
["Informasi untuk eksplanasi sebaiknya berasal dari …","sumber tepercaya","pesan berantai","tebakan","iklan mainan","Isi harus faktual."],
["Peristiwa teknologi yang cocok dijelaskan …","cara pesan surel sampai ke penerima","diskon ponsel","nama teman","warna kesukaan","Memiliki proses."],
["“Oleh karena itu” dipakai untuk menunjukkan …","akibat atau simpulan","urutan alfabet","tempat","sapaan","Menghubungkan sebab dengan akibat."],
["Kalimat yang paling tepat sebagai interpretasi …","Dengan demikian, hujan penting dalam siklus air.","Hujan adalah titik air.","Mula-mula air menguap.","Lalu uap naik.","Berisi simpulan."]];
// PERTEMUAN 8
const BAGIAN=["Tema teks eksplanasi","Kerangka presentasi","Pembukaan","Isi penjelasan","Kesimpulan"];
function susunPresentasi(){const v=BAGIAN.map((_,i)=>document.getElementById("pr"+i).value.trim()),h=document.getElementById("naskah");h.innerHTML=v.some(x=>!x)?"⚠️ Lengkapi semua bagian.":`<div class="card"><h3>🎤 Naskahku: ${esc(v[0])}</h3>${v.slice(1).map((x,i)=>`<p><b>${BAGIAN[i+1]}:</b> ${esc(x)}</p>`).join("")}<p>Sekarang bacakan dengan suara jelas!</p></div>`;}
HALAMAN[8]=[
`<p>Sampaikan karyamu dengan percaya diri.</p><div class="center hero">🎤🧒🏫</div>`,
`<h3>Pengetahuan Awal</h3><ol><li>Mengapa hasil tulisan perlu dipresentasikan?</li><li>Bagaimana agar mudah dipahami?</li><li>Apa yang dilakukan saat teman presentasi?</li></ol><textarea rows="3"></textarea>`,
`<h3>Tujuan</h3><ul><li>Mempresentasikan teks eksplanasi dengan jelas.</li><li>Menanggapi dengan santun.</li></ul>`,
`<h3>Materi</h3><p><b>Presentasi</b> adalah penyampaian informasi secara lisan kepada pendengar. <b>Tujuannya</b> membagikan pengetahuan.</p><p><b>Persiapan:</b> pahami isi, buat kerangka, siapkan gambar, berlatih.</p><p><b>Penyampaian:</b> salam, sebut topik, jelaskan berurutan, simpulkan, buka tanya jawab.</p><p><b>Sikap:</b> suara jelas, bahasa santun, berdiri tegak, tatap pendengar.</p><p><b>Tanggapan:</b> puji hal yang baik, ajukan pertanyaan atau saran dengan sopan.</p><p><b>Etika mendengarkan:</b> diam menyimak, catat, tidak mengejek, angkat tangan sebelum bertanya.</p>`,
`<h3>Siapkan Presentasimu</h3>${BAGIAN.map((b,i)=>`<b>${b}</b><br><textarea id="pr${i}" rows="${i?3:1}"></textarea><br>`).join("")}<button onclick="susunPresentasi()">Susun Naskah</button><div id="naskah"></div>`,
`<h3>Rangkuman</h3><p>Siapkan, latih, sampaikan dengan jelas, dan hargai pendengar. Selanjutnya kerjakan asesmen sumatif 20 soal dari Pertemuan 1–8.</p>`];
SOAL[8]=[
["“Lani terus berlatih membuat salindia meski dua kali gagal.” Watak Lani …","gigih","pemalas","pemarah","sombong","Ia tidak menyerah."],
["“Malam itu, di kamar yang sunyi, Bayu belajar daring.” Latar waktunya …","malam hari","kamar","sunyi","belajar daring","Malam menunjukkan waktu."],
["Tokoh “aku” menceritakan pengalamannya. Sudut pandangnya …","orang pertama","orang ketiga","orang kedua","tanpa pencerita","Kata aku menandai orang pertama."],
["Sinyal terputus, Edo mencatat lalu bertanya esoknya. Amanatnya …","cari jalan keluar saat ada kendala","hentikan belajar","salahkan orang lain","hindari teknologi","Edo tetap berusaha."],
["Akronim dalam kalimat “Ibu membawa adik ke Posyandu sebelum ke kantor KTP” …","Posyandu","KTP","kantor","Ibu","Posyandu dibaca sebagai kata."],
["“Buku ini dapat dibaca luring.” Artinya buku dibaca …","tanpa sambungan internet","hanya di internet","dengan suara keras","di luar rumah","Luring: luar jaringan."],
["Kalimat fakta adalah …","Kelas kami memiliki 28 siswa.","Kelas kami paling hebat.","Kelas kami sangat indah.","Sebaiknya semua suka kelas kami.","Jumlah siswa dapat dihitung."],
["“Robot itu memakai dua baterai. Menurutku warnanya keren.” Opininya …","warnanya keren","robot memakai dua baterai","jumlah baterai","robot itu","Ditandai menurutku."],
["Iklan: “Botol AirKita, isi 600 ml, paling gaya!” Faktanya …","isi 600 ml","paling gaya","nama terdengar indah","pasti disukai","Volume bisa diukur."],
["Iklan: “Daftar sekarang, kursi terbatas!” Tujuan kalimat ini …","mendesak pembaca bertindak","menjelaskan proses","menceritakan tokoh","menyapa guru","Kalimat persuasif."],
["Bagian surel yang menunjukkan pokok pesan …","subjek","penerima","salam penutup","nama pengirim","Subjek meringkas isi."],
["Penutup surel kepada guru yang tepat …","Hormat saya, Sinta","Balas cepat ya!","Dah!","Sudah, gitu aja.","Santun dan jelas."],
["Surel asing meminta kata sandi. Tindakanmu …","tidak membalas dan memberi tahu orang tua","mengirim sandi","meneruskan ke teman","mengklik semua tautan","Kata sandi rahasia."],
["Kata kunci terbaik tentang cara menghemat air di rumah …","cara menghemat air di rumah","air","rumah","hemat","Spesifik."],
["Informasi kesehatan viral tanpa penulis sebaiknya …","dibandingkan dengan sumber resmi","langsung disebarkan","dipercaya karena viral","diberi judul heboh","Periksa sebelum percaya."],
["Struktur eksplanasi yang tepat …","pernyataan umum, deretan penjelas, interpretasi","salam, isi, penutup","judul, harga, ajakan","orientasi, lelucon, pantun","Sesuai struktur."],
["“Sungai meluap karena saluran tersumbat.” Konjungsi kausalitasnya …","karena","sungai","meluap","saluran","Karena menunjukkan sebab."],
["Saat presentasi, sikap yang baik …","menatap pendengar dan bicara jelas","membelakangi kelas","membaca sangat cepat","berbisik","Pesan jadi mudah dipahami."],
["Tanggapan santun untuk teman …","Penjelasanmu runtut; bisa tambahkan contoh?","Presentasimu payah.","Cepat selesaikan!","Aku tidak mau dengar.","Ada apresiasi dan saran."],
["Temanmu gugup dan lupa kalimat. Pendengar sebaiknya …","menunggu dengan tenang","menertawakan","berbicara sendiri","meninggalkan kelas","Menghargai penyaji."]];
