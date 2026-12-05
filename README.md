# Portofolio Nurhalizah Salzabila Tappi

Situs portofolio dua bahasa. Halaman utama berbahasa Inggris, halaman di folder ko/ berbahasa Korea. Situs ini terdiri dari HTML, CSS, dan JavaScript biasa tanpa proses build, sehingga dapat diterbitkan langsung melalui GitHub Pages.

Tampilannya meniru papan PCB. Nama berada di dalam IC berlabel U1, sedangkan tiap bagian halaman diberi penanda komponen seperti U2, Q1, dan J1. Jalur tembaga di sisi kiri menyala mengikuti posisi scroll.

## Struktur Berkas

| Berkas atau folder | Isi |
|---|---|
| index.html | Halaman bahasa Inggris |
| [ko/index.html](ko/index.html) | Halaman bahasa Korea |
| [content/en.js](content/en.js) | Seluruh teks halaman Inggris |
| [content/ko.js](content/ko.js) | Seluruh teks halaman Korea |
| [assets/](assets/) | Tampilan (site.css), animasi dan pengisian halaman (site.js), ikon tab (favicon.svg) |
| [img/](img/) | Foto profil dan foto proyek |

Semua teks halaman ada di folder [content/](content/), sehingga hampir semua perubahan isi cukup dilakukan di sana tanpa menyentuh berkas HTML.

## Mengubah Isi

Buka [content/en.js](content/en.js) dengan editor teks, misalnya VS Code atau Notepad. Ubah teks di antara tanda kutip, lalu simpan. Tanda kutip, koma, dan kurung di sekitarnya jangan ikut terhapus, karena satu tanda yang hilang membuat halaman kosong.

Halaman Korea membaca [content/ko.js](content/ko.js), yang strukturnya sama persis. Setiap perubahan di satu bahasa perlu diulang di bahasa lainnya.

### Kontak, LinkedIn, dan CV

Alamat email ada di bagian contact. Tautan LinkedIn dan GitHub hanya tampil jika kolom url-nya diisi.

```js
email: "nama@email.com",
links: [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/nama-akun" },
  { label: "GitHub", url: "" }
]
```

Untuk tombol CV, buat folder files/ di samping index.html, masukkan berkas PDF ke sana, lalu isi url di bagian cv. Tombolnya muncul di bagian atas halaman dan di bagian kontak.

```js
cv: { label: "Download CV", url: "files/cv-nurhalizah.pdf" },
```

### Menambah Proyek, Pengalaman, atau Pelatihan

Setiap entri adalah satu blok di antara kurung kurawal. Salin satu blok yang sudah ada beserta koma sesudahnya, tempel di posisi yang diinginkan, lalu ubah isinya. Urutan blok sama dengan urutan tampil di halaman. Penanda komponen (Q1, J1, M1, dan seterusnya) dihitung otomatis.

```js
{
  title: "Judul proyek",
  org: "Tim atau institusi",
  period: "Jan – Mar 2026",
  year: "2026",
  desc: "Satu sampai dua kalimat tentang apa yang dikerjakan.",
  tags: ["STM32", "PCB design"],
  image: "img/nama-foto.jpg",
  alt: "Deskripsi singkat isi foto"
},
```

Isian berikut opsional:

- featured: true membuat kartu tampil selebar halaman. Saat ini hanya proyek skripsi yang memakainya.
- points berisi daftar poin tambahan di bawah deskripsi.
- note menampilkan catatan bertanda lampu hijau, misalnya penghargaan.
- figure menampilkan gambar lebar di bawah kartu, misalnya diagram blok, lengkap dengan keterangan dan tautan ke ukuran asli.

Isian yang dikosongkan ("") atau dihapus tidak ditampilkan. Jika jumlah kartu biasa di satu bagian ganjil, kartu terakhir otomatis dibuat lebar supaya tidak ada kolom kosong.

### Foto

Simpan foto di [img/](img/) lalu tulis path-nya, misalnya "img/robot.jpg". Path selalu ditulis dari folder utama, termasuk di content/ko.js.

- Foto proyek ditampilkan dengan rasio 16:10, sehingga foto mendatar paling cocok. Lebar 1200 sampai 1600 piksel sudah cukup.
- Foto profil ditampilkan dengan rasio 4:5.
- Simpan dalam format JPG dengan ukuran di bawah 300 KB per foto supaya halaman cepat dimuat.
- Isi alt dengan deskripsi singkat isi foto. Teks ini dibaca oleh pembaca layar dan muncul jika foto gagal dimuat.

Di komputer dengan mouse, foto proyek tampil berwarna hijau dan kembali ke warna asli saat kursor berada di atas kartu. Di HP, foto selalu tampil berwarna.

### Judul Tab dan Deskripsi Pencarian

Judul tab browser dan deskripsi yang dibaca mesin pencari ada di bagian head pada index.html dan [ko/index.html](ko/index.html). Keduanya ditulis langsung di HTML karena pratinjau tautan di LinkedIn atau KakaoTalk tidak menjalankan JavaScript.

## Melihat Hasil di Komputer

Buka index.html dengan klik dua kali. Halaman tampil di browser tanpa perlu server. Font diambil dari internet, jadi tampilan tanpa koneksi memakai font cadangan.

Jika ada perubahan yang membuat halaman kosong, biasanya penyebabnya tanda kutip atau koma yang hilang di berkas content. Tekan F12 di browser lalu buka tab Console. Pesan error di sana menyebut nomor baris yang bermasalah.

## Menerbitkan di GitHub Pages

1. Unggah seluruh isi folder ini ke repository GitHub dengan visibilitas public.
2. Buka Settings, lalu Pages. Pada Source pilih Deploy from a branch, branch main, folder / (root).
3. Tunggu satu sampai dua menit. Alamat situs muncul di halaman yang sama.

Jika nama repository dibuat sama dengan nama-akun.github.io, situs tampil di alamat https://nama-akun.github.io/. Selain itu, alamatnya https://nama-akun.github.io/nama-repository/. Semua path di situs ini relatif, jadi keduanya berjalan tanpa perubahan kode. Berkas .nojekyll mencegah GitHub memproses ulang isi folder.

## Catatan

- Teks bahasa Korea masih draf terjemahan dan perlu diperiksa penutur asli sebelum situs dibagikan.
- Foto proyek saat ini diambil dari PDF portofolio, sehingga resolusinya rendah. Foto lampu jalan masih berupa potongan tangkapan layar dan sebaiknya diganti foto asli.
- Font yang digunakan adalah Archivo dan IBM Plex Mono dari Google Fonts, serta Pretendard untuk huruf Korea.
