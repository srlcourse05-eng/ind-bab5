const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
let user=localStorage.getItem("srl_user")||"", D={progress:{},history:[]};
const toast=m=>{const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",4000)};
async function api(action,data={}){
  if(!GAS_URL) throw Error("URL backend belum diisi di data.js");
  toast("Memuat…");
  const r=await fetch(GAS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,name:user,...data})});
  const j=await r.json(); if(!j.success) throw Error(j.message); return j;
}
const page=h=>{app.innerHTML=`<section class="page">${h}</section>`;scrollTo(0,0)};
const selesai=()=>P.filter((_,i)=>D.progress[i+1]==="Selesai").length;
const bar=n=>`<div class="bar"><div style="width:${n}%"></div></div>`;
const pct=()=>selesai()*100/8;
const best=m=>Math.max(-1,...D.history.filter(h=>h.meeting==m).map(h=>h.score));
function login(){
  $("#nav").innerHTML="";
  page(`<div class="center"><div class="hero">🌏 👧💻 👦📱</div><h1>MENJADI WARGA DUNIA</h1><p>Buka jendela dunia: baca, pikirkan, dan berkaryalah!</p><input id="n" maxlength="40" placeholder="Nama Pengguna (nama lengkap)" value="${esc(user)}"><br><button id="go">MULAI BELAJAR</button></div>`);
  $("#go").onclick=async()=>{
    const v=$("#n").value.trim(); if(v.length<3) return toast("Isi nama minimal 3 huruf");
    user=v; $("#go").disabled=true;
    try{D=(await api("login")).data;localStorage.setItem("srl_user",user);toast("Berhasil masuk");home()}
    catch(e){toast("Gagal: "+e.message);$("#go").disabled=false}
  };
}
function menu(){
  const items={Beranda:home,"Daftar Materi":home,"Progres Belajar":hasil,"Hasil Kuis":hasil,"Tentang":tentang,"Ganti Pengguna":()=>{localStorage.removeItem("srl_user");user="";D={progress:{},history:[]};login()}};
  $("#nav").innerHTML="";
  for(const k in items){const b=document.createElement("button");b.textContent=k;b.onclick=items[k];$("#nav").append(b)}
}
function home(){
  menu();
  page(`<h2>Halo, ${esc(user)}! Selamat datang di pembelajaran Bahasa Indonesia.</h2><h1>MENJADI WARGA DUNIA</h1><div class="center hero">🧒🌐📚</div><p>Delapan pertemuan untuk menjadi warga digital yang cermat, santun, dan kritis.</p>Progres: ${pct()}%${bar(pct())}`);
  app.innerHTML+=`<div class="grid">${P.map((p,i)=>`<div class="card"><i>${p[0]}</i><h3>Pertemuan ${i+1}: ${p[1]}</h3><p>${p[2]}</p><small>Status: ${D.progress[i+1]||"Belum dimulai"}${best(i+1)>=0?" • Kuis "+best(i+1):""}</small><br><button onclick="buka(${i+1})">MULAI BELAJAR</button></div>`).join("")}</div>`;
}
async function simpan(m,status){
  await api("saveProgress",{meeting:m,status}); D.progress[m]=status; toast("Tersimpan");
}
function buka(m){
  if(!D.progress[m]) simpan(m,"Sedang dipelajari").catch(e=>toast("Gagal: "+e.message));
  const judul=`<small>Pertemuan ${m}</small><h2>${P[m-1][0]} ${P[m-1][1]}</h2>`;
  const S=m==1?[
    `<p>${P[0][2]}</p><div class="center hero">👧💻🏠</div>`,
    `<h3>Pengetahuan Awal</h3><p>Nia mengikuti pelajaran daring dengan ponsel. Suaranya tidak terdengar karena mikrofon masih mati.</p><ol><li>Pernahkah kamu belajar menggunakan internet?</li><li>Apa yang terjadi jika seseorang tidak memahami teknologi?</li><li>Apakah belajar daring bermanfaat?</li><li>Bagaimana mengetahui pesan sebuah cerita?</li></ol><textarea rows="3" placeholder="Tulis pendapatmu dulu"></textarea>`,
    `<h3>Tujuan</h3><ul><li>Menemukan unsur intrinsik cerita.</li><li>Menjelaskan isi dan amanat cerita dengan alasan.</li></ul>`,
    `<h3>Materi (klik untuk membuka)</h3>${[["Cerita","Rangkaian peristiwa yang dialami tokoh."],["Unsur intrinsik","Unsur yang membangun cerita dari dalam."],["Tema","Gagasan pokok cerita."],["Tokoh dan penokohan","Pelaku cerita dan cara menggambarkan wataknya."],["Alur","Urutan peristiwa: maju, mundur, atau campuran."],["Latar","Tempat, waktu, dan suasana."],["Sudut pandang","Orang pertama (aku) atau orang ketiga (ia, nama tokoh)."],["Amanat","Pesan yang dapat dipetik."]].map(a=>`<details><summary><b>${a[0]}</b></summary>${a[1]}</details>`).join("")}`,
    `<h3>Ayo Membaca: Percobaan Ketiga Rani</h3><p>${CERITA}</p><h3>Temukan, lalu cek jawabanmu</h3>${[["Tema?","Kegigihan belajar teknologi"],["Tokoh?","Rani, Dimas, Beni"],["Latar?","Ruang tamu, sore hujan, cemas lalu lega"],["Amanat?","Pantang menyerah dan saling membantu"]].map(a=>`<details><summary>${a[0]}</summary>${a[1]}</details>`).join("")}`,
    `<h3>Rangkuman</h3><p>Unsur intrinsik: tema, tokoh dan penokohan, alur, latar, sudut pandang, dan amanat.</p>`
  ]:HALAMAN[m]||[`<p>${P[m-1][2]}</p>`,`<h3>Ringkasan Materi</h3><p>${RINGKAS[m]}</p>`];
  let i=0;
  const show=()=>{
    page(judul+S[i]+`<hr><button id="p" ${i?"":"disabled"}>Sebelumnya</button><button id="x">${i<S.length-1?"Selanjutnya":SOAL[m]?"Kerjakan Kuis":"Ke Beranda"}</button><button id="h">Beranda</button>`);
    $("#p").onclick=()=>{i--;show()}; $("#h").onclick=home;
    $("#x").onclick=()=>i<S.length-1?(i++,show()):SOAL[m]?kuis(m):home();
  };
  show();
}
const acak=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function kuis(m){
  const Q=SOAL[m].map(s=>({s:s[0],benar:s[1],o:acak(s.slice(1,5)),why:s[5]})), J=[]; let i=0, kirim=false;
  const show=()=>{
    const q=Q[i];
    page(`<small>Soal ${i+1} dari ${Q.length} • terjawab ${J.filter(Boolean).length}</small>${bar((i+1)*100/Q.length)}${({1:CERITA,3:BACA3,4:BACA4,5:BACA5,6:BACA6,7:BACA7})[m]?`<details><summary>Baca teks bacaan</summary>${({1:CERITA,3:BACA3,4:BACA4,5:BACA5,6:BACA6,7:BACA7})[m]}</details>`:""}<h3>${q.s}</h3>${q.o.map((o,k)=>`<button class="opt ${J[i]===o?"on":""}" data-k="${k}">${"ABCD"[k]}. ${o}</button>`).join("")}<hr><button id="p" ${i?"":"disabled"}>Sebelumnya</button><button id="x" ${i<Q.length-1?"":"disabled"}>Selanjutnya</button><button id="f">Selesai</button><button id="h">Beranda</button>`);
    app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{J[i]=q.o[b.dataset.k];show()});
    $("#p").onclick=()=>{i--;show()}; $("#x").onclick=()=>{i++;show()}; $("#h").onclick=home;
    $("#f").onclick=async()=>{
      if(J.filter(Boolean).length<Q.length) return toast("Masih ada soal yang belum dijawab");
      if(kirim) return; kirim=true;
      const benar=Q.filter((q,k)=>J[k]===q.benar).length;
      try{const r=await api("saveQuiz",{meeting:m,correct:benar,total:Q.length,attemptId:Date.now()+"-"+Math.random()});D=r.data;toast("Nilai tersimpan");akhir(m,Q,J,benar)}
      catch(e){kirim=false;toast("Gagal menyimpan: "+e.message+". Tekan Selesai lagi.")}
    };
  };
  show();
}
function akhir(m,Q,J,b){
  const n=b*5, k=n>=90?"Sangat Baik":n>=80?"Baik":n>=70?"Cukup":"Perlu Belajar Lagi";
  page(`<div class="center"><h1>Nilai: ${n}</h1><h3>${k}</h3><p>Benar ${b} • Salah ${Q.length-b}</p><p>Hebat sudah menyelesaikan! Setiap latihan membuatmu makin pandai. 🌟</p></div>${Q.map((q,i)=>`<details><summary>${J[i]===q.benar?"✅":"❌"} ${i+1}. ${q.s}</summary>Jawabanmu: ${J[i]}<br><b>Benar: ${q.benar}</b><br>${q.why}</details>`).join("")}<button onclick="kuis(${m})">Ulangi Kuis</button><button onclick="buka(${m})">Kembali ke Materi</button><button onclick="home()">Beranda</button>`);
}
function hasil(){
  const s=P.map((_,i)=>best(i+1)).filter(v=>v>=0), sum=best(8);
  page(`<h2>Hasil Belajar ${esc(user)}</h2><p>Progres ${pct()}% • Rata-rata nilai terbaik: ${s.length?Math.round(s.reduce((a,b)=>a+b)/s.length):"-"} • Asesmen sumatif: ${sum<0?"-":sum}</p>${bar(pct())}${P.map((p,i)=>{const v=best(i+1);return `<p>${i+1}. ${p[1]} — ${D.progress[i+1]||"Belum dimulai"} — ${v<0?"belum ada nilai":v}</p>${bar(Math.max(v,0))}`}).join("")}<h3>Riwayat Kuis</h3>${D.history.map(h=>`<p>Pertemuan ${h.meeting}: ${h.score} (benar ${h.correct}, salah ${h.total-h.correct}) — ${new Date(h.time).toLocaleString("id-ID")}</p>`).join("")||"<p>Belum ada.</p>"}`);
}
const tentang=()=>page(`<h2>Tentang Pembelajaran</h2><p>Bahasa Indonesia • Kelas 5 SD • Fase C<br>Tema: Menjadi Warga Dunia<br>Bimbel: S.R.L Course<br>Pembuat: AHMAD SHOLEH, S.Pd.</p>`);
login();
