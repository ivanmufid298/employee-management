# Employee Management

Mini Project untuk mencari, menambah, dan melihat detail karyawan. Saat pertama dibuka, sudah ada 100 contoh data karyawan. Data yang ditambahkan tersimpan di browser lewat `localStorage`, jadi aplikasi bisa langsung dicoba tanpa menyiapkan database.

## Tech

Menggunakan Angular 22, Angular Material, Tailwind CSS, Node.js `26.14.0` dan npm `11.21.3`.

```bash
git clone https://github.com/ivanmufid298/employee-management.git
cd employee-management
npm install
npm start
```

Buka [aplikasi di browser](http://localhost:4200), lalu masuk dengan akun demo berikut.

-> Username: `admin`
-> Password: `admin123`

## Start

- Di daftar karyawan, coba cari `Ani` dan pilih grup `Finance`. Klik **Ani Putri** untuk melihat detail dan gajinya. Tekan **OK** untuk kembali. Nama dan grup yang tadi dipilih tetap terisi.
- Klik **Add Employee**, lengkapi formulir, lalu tekan **Save**. Data karyawan baru tetap tersimpan saat halaman dimuat ulang di browser yang sama.
- Untuk mengurutkan data, klik judul kolom **Name**, **Group**, atau **Status**. Jumlah karyawan per halaman bisa diubah di bawah tabel.
- Tombol **Edit** dan **Delete** menampilkan contoh notifikasi. Data karyawan tetap sama.

## Test and Build

Jalankan semua tes satu kali dengan perintah berikut.

```bash
npm test -- --watch=false
```

Untuk build projectnya:

```bash
npm run build
```