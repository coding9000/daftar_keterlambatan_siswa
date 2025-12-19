let nomorOtomatis = 1;

// Update jam, tanggal, hari otomatis
function updateWaktu() {
  const now = new Date();
  const jam = now.toLocaleTimeString("id-ID");
  const tanggal = now.toLocaleDateString("id-ID");
  const hari = now.toLocaleDateString("id-ID", { weekday: "long" });

  document.getElementById("jam").textContent = jam;
  document.getElementById("tanggal").textContent = tanggal;
  document.getElementById("hari").textContent = hari;
}
setInterval(updateWaktu, 1000);
updateWaktu();

function hitungNilai() {
  const jamSekarang = document.getElementById("jam").textContent;
  const tanggal = document.getElementById("tanggal").textContent;
  const hari = document.getElementById("hari").textContent;
  const petugas = document.getElementById("petugas").value;
  const cuaca = document.getElementById("cuaca").value;
  const namaSiswa = document.getElementById("namaSiswa").value;
  const kelas = document.getElementById("kelas").value;
  const jamMasuk = document.getElementById("jamMasuk").value;
  const aksesoris = document.getElementById("aksesoris").value;

  let nilai = 0;
  let lamaText = "";

  if (jamMasuk) {
    const [h, m] = jamMasuk.split(":").map(Number);
    const jamMasukDate = new Date();
    jamMasukDate.setHours(h, m, 0);

    const batasJam = new Date();
    batasJam.setHours(7, 0, 0);

    const selisihMenit = Math.floor((jamMasukDate - batasJam) / 60000);

    if (selisihMenit <= 0) {
      lamaText = "Tepat waktu";
      nilai = 0;
    } else if (selisihMenit <= 5) {
      lamaText = "0-5 menit";
      nilai = 0.5;
    } else if (selisihMenit <= 10) {
      lamaText = "6-10 menit";
      nilai = 1;
    } else if (selisihMenit <= 30) {
      lamaText = "11-30 menit";
      nilai = 1.5;
    } else {
      lamaText = "> 30 menit";
      nilai = 2;
    }
  }

  if (aksesoris === "tidak") {
    nilai += 1;
  }

  const table = document.getElementById("rekapTable").getElementsByTagName("tbody")[0];
  const row = table.insertRow();

  row.insertCell(0).textContent = nomorOtomatis;
  row.insertCell(1).textContent = jamSekarang;
  row.insertCell(2).textContent = tanggal;
  row.insertCell(3).textContent = hari;
  row.insertCell(4).textContent = petugas;
  row.insertCell(5).textContent = cuaca;
  row.insertCell(6).textContent = namaSiswa;
  row.insertCell(7).textContent = kelas;
  row.insertCell(8).textContent = lamaText;
  row.insertCell(9).textContent = aksesoris === "lengkap" ? "Lengkap" : "Tidak Lengkap";
  row.insertCell(10).textContent = nilai;

  nomorOtomatis++;
  document.getElementById("nomor").textContent = nomorOtomatis;
}

// Bagian 4: Export ke Excel
function exportExcel() {
  const table = document.getElementById("rekapTable");
  const wb = XLSX.utils.table_to_book(table, { sheet: "Rekap" });
  XLSX.writeFile(wb, "rekap_keterlambatan.xlsx");
}

//Bagian 5: Bersihkan Hasil
function bersihkanHasil() {
  const tableBody = document.getElementById("rekapTable").getElementsByTagName("tbody")[0];
  tableBody.innerHTML = ""; // kosongkan isi tabel
  nomorOtomatis = 1; // reset nomor otomatis
  document.getElementById("nomor").textContent = nomorOtomatis;
  alert("Data rekap berhasil dibersihkan!");
}

//Baggian Upload Google drive
