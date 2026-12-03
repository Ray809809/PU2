/**
 * Logger Studio - Dashboard Kearsipan BBWS Cimanuk Cisanggarung
 * Implementasi lengkap alur kerja Petugas Gedung -> Database Sheets -> Looker Studio Dashboard
 */

// ==================== DEFAULT DATABASE INITIAL DATA ====================
const defaultData = {
  MASTER_GEDUNG: [
    { kode: "G01", nama: "Gedung Utama", petugas: "Lamri Ramdani", email: "lamriramdani@gmail.com", status: "Aktif" },
    { kode: "G02", nama: "Gedung OP A Yani", petugas: "Yulian Frasanti", email: "yulianfrasanti@gmail.com", status: "Aktif" },
    { kode: "G03", nama: "Gedung OP Evakuasi", petugas: "Syaiful Hidayat", email: "ipung.doyox1987@gmail.com", status: "Aktif" },
    { kode: "G04", nama: "Gedung PJPA Evakuasi", petugas: "Nita Handayani", email: "bidangpjpa2026@gmail.com", status: "Aktif" },
    { kode: "G05", nama: "Gedung Cipanas", petugas: "Ali Idrus", email: "aidrus919@gmail.com", status: "Aktif" },
    { kode: "G06", nama: "Gedung Jati Gede", petugas: "Anton Noor Rochman", email: "anton.nr07@gmail.om", status: "Aktif" },
    { kode: "G07", nama: "Gedung Rentang", petugas: "Saheri", email: "heriakew456@gmail.com", status: "Aktif" },
    { kode: "G08", nama: "Gedung Ciledug (PJSA)", petugas: "Dian Pratiwi", email: "dpherlina@gmail.com", status: "Aktif" },
    { kode: "G09", nama: "Gedung Satker Bendungan A Yani", petugas: "Melinda Febriyanti", email: "melindafebriyanti67@gmail.com", status: "Aktif" }
  ],
  MASTER_KPI: [
    { id: 1, indikator: "Pengelolaan Arsip Aktif", target: 95, bobot: 15, deskripsi: "Persentase arsip aktif yang teridentifikasi, tertata, dan tersimpan sesuai klasifikasi" },
    { id: 2, indikator: "Pengelolaan Arsip Inaktif", target: 95, bobot: 10, deskripsi: "Persentase arsip inaktif yang tertata dalam ruang penyimpanan sesuai ketentuan" },
    { id: 3, indikator: "Layanan Peminjaman Arsip", target: 95, bobot: 10, deskripsi: "Persentase permintaan peminjaman arsip yang dilayani sesuai SOP dan batas waktu" },
    { id: 4, indikator: "Pengembalian Arsip", target: 98, bobot: 5, deskripsi: "Persentase arsip yang dikembalikan dan ditempatkan kembali pada lokasi penyimpanan secara tepat" },
    { id: 5, indikator: "Pemindahan Arsip", target: 95, bobot: 10, deskripsi: "Persentase arsip yang telah memenuhi kriteria pemindahan dan dipindahkan dari unit pengolah ke unit kearsipan" },
    { id: 6, indikator: "Pemberkasan Arsip", target: 95, bobot: 15, deskripsi: "Persentase arsip yang telah diberkaskan berdasarkan klasifikasi dan sistem pemberkasan yang berlaku" },
    { id: 7, indikator: "Penyusutan – Usul Serah", target: 100, bobot: 10, deskripsi: "Persentase arsip bernilai guna permanen yang telah diidentifikasi dan diusulkan untuk diserahkan sesuai JRA/prosedur" },
    { id: 8, indikator: "Penyusutan – Usul Musnah", target: 100, bobot: 10, deskripsi: "Persentase arsip yang telah habis retensinya dan memenuhi kriteria musnah yang telah diidentifikasi serta diusulkan untuk dimusnahkan" },
    { id: 9, indikator: "Pemeliharaan Arsip", target: 95, bobot: 5, deskripsi: "Persentase kegiatan pemeliharaan dan pemeriksaan kondisi arsip yang terlaksana sesuai jadwal" },
    { id: 10, indikator: "Monitoring dan Pelaporan Kearsipan", target: 100, bobot: 10, deskripsi: "Persentase laporan dan monitoring kegiatan kearsipan yang diselesaikan tepat waktu" }
  ],
  REKAP_GEDUNG: [
    { gedung: "Gedung Utama", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung OP A Yani", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung OP Evakuasi", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung PJPA Evakuasi", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung Cipanas", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung Jati Gede", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung Rentang", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung Ciledug (PJSA)", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" },
    { gedung: "Gedung Satker Bendungan A Yani", aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" }
  ],
  STOK_ARSIP: [
    // G02 - Gedung OP A Yani (Gedung Ahmad Yani) - Update 2026-10-16
    { id: 1, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2015)", kategori: "Arsip Tahun 2015", jumlah: 53, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 2, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2016)", kategori: "Arsip Tahun 2016", jumlah: 108, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 3, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2017)", kategori: "Arsip Tahun 2017", jumlah: 185, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 4, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2018)", kategori: "Arsip Tahun 2018", jumlah: 69, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 5, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2019)", kategori: "Arsip Tahun 2019", jumlah: 72, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 6, gedung: "Gedung OP A Yani", bulan: "2026-10 (Arsip 2020)", kategori: "Arsip Tahun 2020", jumlah: 13, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    // G05 - Gedung Cipanas (Gedung Arsip Bendungan Cipanas) - Update 2026-10-10
    { id: 7, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2016)", kategori: "Arsip Tahun 2016", jumlah: 7, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 8, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2017)", kategori: "Arsip Tahun 2017", jumlah: 6, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 9, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2018)", kategori: "Arsip Tahun 2018", jumlah: 12, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 10, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2019)", kategori: "Arsip Tahun 2019", jumlah: 36, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 11, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2020)", kategori: "Arsip Tahun 2020", jumlah: 24, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 12, gedung: "Gedung Cipanas", bulan: "2026-10 (Arsip 2021)", kategori: "Arsip Tahun 2021", jumlah: 63, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    // G03 - Gedung OP Evakuasi - Update 2026-10-12
    { id: 13, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2014)", kategori: "Arsip Tahun 2014", jumlah: 11, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 14, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2015)", kategori: "Arsip Tahun 2015", jumlah: 10, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 15, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2016)", kategori: "Arsip Tahun 2016", jumlah: 41, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 16, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2017)", kategori: "Arsip Tahun 2017", jumlah: 34, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 17, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2018)", kategori: "Arsip Tahun 2018", jumlah: 19, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 18, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2019)", kategori: "Arsip Tahun 2019", jumlah: 173, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 19, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2022)", kategori: "Arsip Tahun 2022", jumlah: 16, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 20, gedung: "Gedung OP Evakuasi", bulan: "2026-10 (Arsip 2023)", kategori: "Arsip Tahun 2023", jumlah: 2, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    // G01 - Gedung Utama - Update 2026-10-13
    { id: 21, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2008)", kategori: "Arsip Tahun 2008", jumlah: 5, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 22, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2009)", kategori: "Arsip Tahun 2009", jumlah: 4, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 23, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2010)", kategori: "Arsip Tahun 2010", jumlah: 8, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 24, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2011)", kategori: "Arsip Tahun 2011", jumlah: 6, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 25, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2012)", kategori: "Arsip Tahun 2012", jumlah: 28, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 26, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2013)", kategori: "Arsip Tahun 2013", jumlah: 25, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 27, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2014)", kategori: "Arsip Tahun 2014", jumlah: 53, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 28, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2015)", kategori: "Arsip Tahun 2015", jumlah: 126, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 29, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2016)", kategori: "Arsip Tahun 2016", jumlah: 111, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 30, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2017)", kategori: "Arsip Tahun 2017", jumlah: 75, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 31, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2018)", kategori: "Arsip Tahun 2018", jumlah: 48, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 32, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2019)", kategori: "Arsip Tahun 2019", jumlah: 58, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 33, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2020)", kategori: "Arsip Tahun 2020", jumlah: 22, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 34, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2021)", kategori: "Arsip Tahun 2021", jumlah: 26, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 35, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2022)", kategori: "Arsip Tahun 2022", jumlah: 108, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 36, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2023)", kategori: "Arsip Tahun 2023", jumlah: 35, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 37, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2024)", kategori: "Arsip Tahun 2024", jumlah: 10, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 38, gedung: "Gedung Utama", bulan: "2026-10 (Arsip 2026)", kategori: "Arsip Tahun 2026", jumlah: 6, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    // G09 - Gedung Satker Bendungan A Yani (SNVT Pembangunan Bendungan) - Update 2026-10-20
    { id: 39, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2014)", kategori: "Arsip Tahun 2014", jumlah: 30, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 40, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2015)", kategori: "Arsip Tahun 2015", jumlah: 35, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 41, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2016)", kategori: "Arsip Tahun 2016", jumlah: 38, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 42, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2017)", kategori: "Arsip Tahun 2017", jumlah: 34, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 43, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2018)", kategori: "Arsip Tahun 2018", jumlah: 27, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 44, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2019)", kategori: "Arsip Tahun 2019", jumlah: 35, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 45, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2020)", kategori: "Arsip Tahun 2020", jumlah: 3, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 46, gedung: "Gedung Satker Bendungan A Yani", bulan: "2026-10 (Arsip 2013/2016)", kategori: "Arsip Tahun 2013/2016", jumlah: 4, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    // G06 - Gedung Jati Gede (UPB Jatigede) - Update 2026-10-22
    { id: 47, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1970)", kategori: "Arsip Tahun 1970", jumlah: 1, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 48, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1973)", kategori: "Arsip Tahun 1973", jumlah: 2, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 49, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1976)", kategori: "Arsip Tahun 1976", jumlah: 1, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 50, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1977)", kategori: "Arsip Tahun 1977", jumlah: 3, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 51, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1978)", kategori: "Arsip Tahun 1978", jumlah: 2, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 52, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1980)", kategori: "Arsip Tahun 1980", jumlah: 4, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 53, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1981)", kategori: "Arsip Tahun 1981", jumlah: 1, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 54, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1982)", kategori: "Arsip Tahun 1982", jumlah: 3, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 55, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1983)", kategori: "Arsip Tahun 1983", jumlah: 4, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 56, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1984)", kategori: "Arsip Tahun 1984", jumlah: 1, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 57, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1985)", kategori: "Arsip Tahun 1985", jumlah: 5, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 58, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 1986)", kategori: "Arsip Tahun 1986", jumlah: 2, satuan: "Box", lokasi: "-", kondisi: "Baik" },
    { id: 59, gedung: "Gedung Jati Gede", bulan: "2026-10 (Arsip 2013)", kategori: "Arsip Tahun 2013", jumlah: 228, satuan: "Box", lokasi: "-", kondisi: "Baik" }
  ],
  RENCANA_MUSNAH: [],
  TREND_MONTHLY: {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    aktif: [88, 89, 90, 92, 93, 94, 95, 94, 96, 95, 96, 97],
    inaktif: [84, 85, 85, 87, 88, 89, 90, 89, 91, 90, 92, 93],
    pinjam: [91, 92, 93, 94, 95, 96, 96, 95, 97, 98, 97, 98],
    kelola: [86, 87, 88, 89, 90, 91, 92, 90, 92, 93, 93, 94]
  },
  REALISASI_MUSNAH_PER_BULAN: {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    target: [1000, 1200, 1500, 1800, 2000, 2200, 2100, 2300, 2000, 2350, 2200, 2400],
    realisasi: [950, 1100, 1450, 1750, 1980, 2150, 2050, 2280, 1950, 2350, 0, 0]
  }
};

// State Storage
let appData = {};

function initStorage() {
  const saved = localStorage.getItem("pu_kearsipan_db_v2");
  if (saved) {
    try {
      appData = JSON.parse(saved);
    } catch (e) {
      appData = JSON.parse(JSON.stringify(defaultData));
    }
  } else {
    appData = JSON.parse(JSON.stringify(defaultData));
    saveStorage();
  }
}

function saveStorage() {
  localStorage.setItem("pu_kearsipan_db_v2", JSON.stringify(appData));
}

function resetDataDefault() {
  if (confirm("Reset seluruh data ke kondisi awal template?")) {
    appData = JSON.parse(JSON.stringify(defaultData));
    saveStorage();
    location.reload();
  }
}

// Chart Instances
let chartInstances = {};

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  renderRekapGedungTable();
  render10KPICards();
  renderStokTable();
  renderMusnahTable();
  renderDbTable("MASTER_GEDUNG");
  renderSDMTargetTable();
  renderRencana5Tahun();
  renderRekapLaporan();
  initCharts();
});

// ==================== NAVIGATION / TABS ====================
function switchTab(tabId) {
  // Hide all sections
  document.querySelectorAll(".tab-content").forEach(el => el.classList.add("hidden"));
  // Remove active from nav items
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));

  // Show selected tab
  const targetSection = document.getElementById(`tab-${tabId}`);
  if (targetSection) {
    targetSection.classList.remove("hidden");
  }

  // Set active nav
  const activeNav = document.getElementById(`nav-${tabId}`);
  if (activeNav) {
    activeNav.classList.add("active");
  }

  // Update Top Bar Title & Rail Vertical Label
  const titles = {
    beranda: "Logger Studio - Capaian KPI Kearsipan",
    kpi: "Menu 02 — KPI Kearsipan (10 Indikator Standar)",
    stok: "Menu 03 — Stok Pengelolaan Arsip di Seluruh Gedung",
    musnah: "Menu 04 — Rencana & Realisasi Pemusnahan Arsip",
    "input-data": "Menu Input Data — Petugas Gedung Arsip",
    laporan: "Menu 05 — Laporan Eksekutif & Tindak Lanjut Pimpinan",
    database: "Struktur Database Pusat — Google Sheets Format",
    "sdm-target": "Penentuan SDM Gedung & Konversi Target Kerja Berjenjang",
    "anri-rekap": "Rekap Semesteran (6 Bulan), Laporan ANRI & Rencana 5 Tahun"
  };
  if (titles[tabId]) {
    document.getElementById("topBarTitle").textContent = titles[tabId];
  }

  const railLabels = {
    beranda: "BERANDA",
    kpi: "KPI ARSIP",
    stok: "STOK ARSIP",
    musnah: "PEMUSNAHAN",
    "input-data": "INPUT DATA",
    laporan: "LAPORAN",
    database: "DATABASE",
    "sdm-target": "SDM & TARGET",
    "anri-rekap": "REKAP ANRI"
  };
  const railEl = document.getElementById("railActiveLabel");
  if (railEl && railLabels[tabId]) {
    railEl.textContent = railLabels[tabId];
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById("appSidebar");
  if (sidebar) {
    sidebar.classList.toggle("collapsed");
  }
}

function filterSidebarMenu(query) {
  const q = query.trim().toLowerCase();
  document.querySelectorAll("#appSidebar .nav-item[data-label]").forEach(btn => {
    const label = (btn.getAttribute("data-label") || btn.textContent).toLowerCase();
    btn.classList.toggle("hidden", q !== "" && !label.includes(q));
  });
}

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    const searchInput = document.getElementById("sidebarSearchInput");
    if (searchInput) {
      e.preventDefault();
      const sidebar = document.getElementById("appSidebar");
      if (sidebar && sidebar.classList.contains("collapsed")) {
        sidebar.classList.remove("collapsed");
      }
      searchInput.focus();
    }
  }
});

// ==================== MODAL CONTROLS ====================
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

// ==================== CHARTS INITIALIZATION & ANIMATION ====================
function initCharts() {
  // Animasi progressive drawing untuk diagram garis tren (seperti digambar dari titik awal ke akhir)
  const totalDuration = 2200;
  const delayBetweenPoints = totalDuration / 12;
  const previousY = (ctx) => ctx.index === 0 ? ctx.chart.scales.y.getPixelForValue(70) : ctx.chart.getDatasetMeta(ctx.datasetIndex).data[ctx.index - 1].getProps(['y'], true).y;

  const progressiveLineAnimation = {
    x: {
      type: 'number',
      easing: 'easeInOutQuart',
      duration: delayBetweenPoints,
      from: NaN, // skip initial
      delay(ctx) {
        if (ctx.type !== 'data' || ctx.xStarted) {
          return 0;
        }
        ctx.xStarted = true;
        return ctx.index * delayBetweenPoints;
      }
    },
    y: {
      type: 'number',
      easing: 'easeInOutQuart',
      duration: delayBetweenPoints,
      from: previousY,
      delay(ctx) {
        if (ctx.type !== 'data' || ctx.yStarted) {
          return 0;
        }
        ctx.yStarted = true;
        return ctx.index * delayBetweenPoints;
      }
    }
  };

  // 1. Chart Tren Capaian KPI (Line Chart)
  const ctxTrend = document.getElementById("trendKPIChart");
  if (ctxTrend) {
    if (chartInstances.trend) chartInstances.trend.destroy();
    chartInstances.trend = new Chart(ctxTrend, {
      type: "line",
      data: {
        labels: appData.TREND_MONTHLY.labels,
        datasets: [
          {
            label: "Arsip Aktif",
            data: appData.TREND_MONTHLY.aktif,
            borderColor: "#2563eb",
            backgroundColor: "rgba(37, 99, 235, 0.12)",
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: true
          },
          {
            label: "Arsip Inaktif",
            data: appData.TREND_MONTHLY.inaktif,
            borderColor: "#10b981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: false
          },
          {
            label: "Layanan Peminjaman",
            data: appData.TREND_MONTHLY.pinjam,
            borderColor: "#f59e0b",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: false
          },
          {
            label: "Pengelolaan Arsip",
            data: appData.TREND_MONTHLY.kelola,
            borderColor: "#8b5cf6",
            backgroundColor: "rgba(139, 92, 246, 0.1)",
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: progressiveLineAnimation,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => ` ${context.dataset.label}: ${context.raw}%`
            }
          }
        },
        scales: {
          y: {
            min: 70,
            max: 100,
            ticks: {
              callback: (val) => val + "%",
              stepSize: 5,
              font: { size: 10 }
            },
            grid: { color: "#f1f5f9" }
          },
          x: {
            grid: { display: false },
            ticks: { font: { size: 10 } }
          }
        }
      }
    });
  }

  // 2. Chart Komposisi Stok Arsip (Donut) - Efek berputar melingkar & membesar
  const ctxStok = document.getElementById("komposisiStokChart");
  if (ctxStok) {
    if (chartInstances.stok) chartInstances.stok.destroy();
    chartInstances.stok = new Chart(ctxStok, {
      type: "doughnut",
      data: {
        labels: ["Arsip Aktif (50%)", "Arsip Inaktif (41%)", "Arsip Vital (9%)"],
        datasets: [{
          data: [6230, 5120, 1100],
          backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
          borderWidth: 2,
          borderColor: "#ffffff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "70%",
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 2000,
          easing: "easeOutCirc"
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 10, font: { size: 9 } }
          }
        }
      }
    });
  }

  // 3. Status Pemusnahan YTD (Donut)
  const ctxStatusMusnah = document.getElementById("statusMusnahChart");
  if (ctxStatusMusnah) {
    if (chartInstances.statusMusnah) chartInstances.statusMusnah.destroy();
    chartInstances.statusMusnah = new Chart(ctxStatusMusnah, {
      type: "doughnut",
      data: {
        labels: ["Telah Dimusnahkan (1.850)", "Dalam Proses (500)", "Rencana (2.350)"],
        datasets: [{
          data: [1850, 500, 2350],
          backgroundColor: ["#2563eb", "#38bdf8", "#f97316"],
          borderWidth: 2,
          borderColor: "#ffffff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 2200,
          easing: "easeOutCubic"
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 10, font: { size: 9 } }
          }
        }
      }
    });
  }

  // 4. Realisasi Pemusnahan per Bulan (Bar Chart) - Efek batang tumbuh satu per satu dari bawah
  const ctxRealisasiBar = document.getElementById("realisasiMusnahBarChart");
  if (ctxRealisasiBar) {
    if (chartInstances.realisasiBar) chartInstances.realisasiBar.destroy();
    chartInstances.realisasiBar = new Chart(ctxRealisasiBar, {
      type: "bar",
      data: {
        labels: appData.REALISASI_MUSNAH_PER_BULAN.labels,
        datasets: [
          {
            label: "Realisasi (Box)",
            data: appData.REALISASI_MUSNAH_PER_BULAN.realisasi,
            backgroundColor: "#2563eb",
            borderRadius: 4
          },
          {
            type: "line",
            label: "Target Rencana (Box)",
            data: appData.REALISASI_MUSNAH_PER_BULAN.target,
            borderColor: "#f59e0b",
            borderWidth: 2,
            borderDash: [5, 5],
            pointRadius: 3,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animations: {
          y: {
            easing: 'easeInOutCubic',
            duration: 1800,
            from: (ctx) => {
              if (ctx.type === 'data') {
                return ctx.chart.scales.y.getPixelForValue(0);
              }
            },
            delay(ctx) {
              if (ctx.type !== 'data') return 0;
              return ctx.index * 100;
            }
          }
        },
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { font: { size: 10 } },
            grid: { color: "#f1f5f9" }
          },
          x: {
            grid: { display: false },
            ticks: { font: { size: 10 } }
          }
        }
      }
    });
  }
}

// Fungsi untuk memainkan ulang animasi diagram kapan saja
function replayChartAnimations() {
  initCharts();
}

// ==================== RENDERING TABLES & VIEWS ====================

// Rekap Tabel Gedung pada Beranda
function renderRekapGedungTable() {
  const tbody = document.getElementById("rekapGedungTableBody");
  if (!tbody) return;

  tbody.innerHTML = appData.REKAP_GEDUNG.map(row => {
    let badgeColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (row.status === "Baik") badgeColor = "bg-blue-50 text-blue-700 border-blue-200";
    if (row.status === "Cukup") badgeColor = "bg-amber-50 text-amber-700 border-amber-200";

    return `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-2.5 px-3 font-semibold text-slate-800">${row.gedung}</td>
        <td class="py-2.5 px-3 text-center text-slate-700">${row.aktif}%</td>
        <td class="py-2.5 px-3 text-center text-slate-700">${row.inaktif}%</td>
        <td class="py-2.5 px-3 text-center text-slate-700">${row.pinjam}%</td>
        <td class="py-2.5 px-3 text-center text-slate-700">${row.kelola}%</td>
        <td class="py-2.5 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${badgeColor}">
            ${row.status}
          </span>
        </td>
      </tr>
    `;
  }).join("");
}

// 10 Indikator KPI Cards & Detail Table
function render10KPICards() {
  const container = document.getElementById("kpi10CardsContainer");
  const detailTable = document.getElementById("tableDetail10KPI");
  if (!container || !detailTable) return;

  // Render Cards
  container.innerHTML = appData.MASTER_KPI.map(kpi => {
    return `
      <div class="bg-slate-50 border border-slate-200 rounded-lg p-3 hover:border-blue-400 transition">
        <div class="text-[10px] font-semibold text-slate-400 uppercase">Indikator ${kpi.id}</div>
        <div class="text-xs font-bold text-slate-800 mt-1 truncate" title="${kpi.indikator}">${kpi.indikator}</div>
        <div class="flex items-baseline justify-between mt-2 pt-2 border-t border-slate-200">
          <span class="text-xs text-slate-500">Target</span>
          <span class="text-sm font-extrabold text-blue-600">&ge; ${kpi.target}%</span>
        </div>
      </div>
    `;
  }).join("");

  detailTable.innerHTML = appData.MASTER_KPI.map((kpi) => {
    const nilaiGedung = appData.REKAP_GEDUNG.map((g) => {
      if (kpi.id === 1) return g.aktif || 0;
      if (kpi.id === 2) return g.inaktif || 0;
      if (kpi.id === 3) return g.pinjam || 0;
      return g.kelola || 0;
    });
    const avg = nilaiGedung.length
      ? (nilaiGedung.reduce((a, b) => a + b, 0) / nilaiGedung.length).toFixed(1)
      : "0.0";
    const pass = parseFloat(avg) >= kpi.target;

    return `
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-3 font-medium text-slate-800">
          ${kpi.id}. ${kpi.indikator}
        </td>
        <td class="py-2.5 px-3 text-center font-bold text-slate-600">&ge; ${kpi.target}%</td>
        ${nilaiGedung.map(v => `<td class="py-2.5 px-2 text-center text-slate-700">${v}%</td>`).join("")}
        <td class="py-2.5 px-3 text-center font-bold text-blue-700">${avg}%</td>
        <td class="py-2.5 px-3 text-center">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${pass ? 'Tercapai' : 'Belum'}
          </span>
        </td>
      </tr>
    `;
  }).join("");
}

// Tabel Stok Arsip
function renderStokTable() {
  const tbody = document.getElementById("tableStokArsipBody");
  if (!tbody) return;

  tbody.innerHTML = appData.STOK_ARSIP.map(item => {
    return `
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-3 font-semibold text-slate-800">${item.gedung}</td>
        <td class="py-2.5 px-3 text-slate-600 font-mono text-[11px]">${item.bulan}</td>
        <td class="py-2.5 px-3 font-medium text-slate-700">${item.kategori}</td>
        <td class="py-2.5 px-3 text-right font-bold text-slate-800">${item.jumlah.toLocaleString('id-ID')}</td>
        <td class="py-2.5 px-3 text-slate-600">${item.satuan}</td>
        <td class="py-2.5 px-3 text-slate-600">${item.lokasi}</td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-medium ${item.kondisi === 'Baik' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
            ${item.kondisi}
          </span>
        </td>
        <td class="py-2.5 px-3 text-center">
          <button onclick="deleteStokItem(${item.id})" class="text-rose-500 hover:text-rose-700">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Tabel Rencana Pemusnahan
function renderMusnahTable() {
  const tbody = document.getElementById("tableRencanaMusnahBody");
  if (!tbody) return;

  if (!appData.RENCANA_MUSNAH || appData.RENCANA_MUSNAH.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="py-6 text-center text-slate-400 text-xs">Belum ada data rencana pemusnahan arsip.</td></tr>`;
    return;
  }

  tbody.innerHTML = appData.RENCANA_MUSNAH.map(item => {
    let statusBadge = "bg-slate-100 text-slate-700";
    if (item.status === "Selesai") statusBadge = "bg-emerald-100 text-emerald-800";
    if (item.status === "Dalam Proses") statusBadge = "bg-sky-100 text-sky-800";
    if (item.status === "Rencana") statusBadge = "bg-amber-100 text-amber-800";

    return `
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-3 font-semibold text-slate-800">${item.gedung}</td>
        <td class="py-2.5 px-3 font-medium text-slate-700">${item.jenis}</td>
        <td class="py-2.5 px-3 text-slate-600">${item.kurun}</td>
        <td class="py-2.5 px-3 text-slate-600 italic">${item.jra}</td>
        <td class="py-2.5 px-3 text-right font-bold text-slate-800">${item.target.toLocaleString('id-ID')} Box</td>
        <td class="py-2.5 px-3 text-slate-700 font-semibold">${item.bulan}</td>
        <td class="py-2.5 px-3 text-center">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${statusBadge}">
            ${item.status}
          </span>
        </td>
        <td class="py-2.5 px-3 text-right font-bold text-blue-700">${item.realisasi.toLocaleString('id-ID')} Box</td>
        <td class="py-2.5 px-3 text-center">
          <button onclick="deleteMusnahItem(${item.id})" class="text-rose-500 hover:text-rose-700">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// ==================== DATABASE SHEETS VIEWER ====================
function switchDbTable(tableName) {
  // Update button active
  document.querySelectorAll(".db-tab-btn").forEach(btn => {
    btn.classList.remove("bg-white", "text-slate-800", "shadow-sm");
    btn.classList.add("text-slate-600");
  });
  const activeBtn = document.getElementById(`btn-db-${tableName}`);
  if (activeBtn) {
    activeBtn.classList.add("bg-white", "text-slate-800", "shadow-sm");
    activeBtn.classList.remove("text-slate-600");
  }

  renderDbTable(tableName);
}

function renderDbTable(tableName) {
  const table = document.getElementById("tableDatabaseView");
  if (!table) return;

  const data = appData[tableName] || [];
  if (data.length === 0) {
    table.innerHTML = `<tr><td class="p-4 text-center text-slate-400">Tidak ada data di tabel ${tableName}</td></tr>`;
    return;
  }

  const headers = Object.keys(data[0]);

  let headerHtml = `<thead class="bg-slate-100 text-slate-700 uppercase font-semibold border-b border-slate-200"><tr>`;
  headers.forEach(h => {
    headerHtml += `<th class="py-2.5 px-3">${h}</th>`;
  });
  headerHtml += `</tr></thead>`;

  let bodyHtml = `<tbody class="divide-y divide-slate-100">`;
  data.forEach(row => {
    bodyHtml += `<tr class="hover:bg-slate-50">`;
    headers.forEach(h => {
      bodyHtml += `<td class="py-2 px-3 text-slate-700 font-mono text-[11px]">${row[h] !== undefined ? row[h] : ''}</td>`;
    });
    bodyHtml += `</tr>`;
  });
  bodyHtml += `</tbody>`;

  table.innerHTML = headerHtml + bodyHtml;
}

// ==================== FORM INPUT PETUGAS ====================
function handleFormInput(e) {
  e.preventDefault();

  const gedung = document.getElementById("inputGedungSelect").value;
  const bulan = document.getElementById("inputBulanTahun").value;
  const petugas = document.getElementById("inputNamaPetugas").value;
  const linkBukti = document.getElementById("inputLinkBukti").value;

  const kpiAktif = parseInt(document.getElementById("inputKpiAktif").value) || 0;
  const kpiInaktif = parseInt(document.getElementById("inputKpiInaktif").value) || 0;
  const kpiPinjam = parseInt(document.getElementById("inputKpiPinjam").value) || 0;
  const kpiKelola = 92; // Rata-rata komposit

  // Masukkan ke log input DB
  if (!appData.INPUT_KPI) appData.INPUT_KPI = [];
  appData.INPUT_KPI.unshift({
    id: Date.now(),
    tanggal: new Date().toISOString().split("T")[0],
    gedung: gedung,
    indikator: "Lengkap (10 Indikator)",
    realisasi: `${kpiAktif}%`,
    target: "95%",
    petugas: petugas,
    bukti: linkBukti
  });

  // Update rekap gedung terkait
  const targetGedung = appData.REKAP_GEDUNG.find(g => g.gedung === gedung || g.gedung.includes(gedung));
  if (targetGedung) {
    targetGedung.aktif = kpiAktif;
    targetGedung.inaktif = kpiInaktif;
    targetGedung.pinjam = kpiPinjam;
    targetGedung.kelola = kpiKelola;
    targetGedung.status = kpiAktif >= 95 ? "Sangat Baik" : (kpiAktif >= 90 ? "Baik" : "Cukup");
  }

  saveStorage();
  renderRekapGedungTable();
  renderRekapLaporan();
  alert(`Data berhasil disimpan ke Database Pusat!\n\nPetugas: ${petugas}\nGedung: ${gedung}\nBulan: ${bulan}\nBukti Dukung: ${linkBukti}\n\nDashboard otomatis diperbarui.`);
  switchTab("beranda");
}

// ==================== CRUD & ACTIONS ====================
function deleteStokItem(id) {
  if (confirm("Hapus baris stok ini?")) {
    appData.STOK_ARSIP = appData.STOK_ARSIP.filter(item => item.id !== id);
    saveStorage();
    renderStokTable();
    renderRekapLaporan();
  }
}

function deleteMusnahItem(id) {
  if (confirm("Hapus usul rencana pemusnahan ini?")) {
    appData.RENCANA_MUSNAH = appData.RENCANA_MUSNAH.filter(item => item.id !== id);
    saveStorage();
    renderMusnahTable();
    renderRekapLaporan();
  }
}

function openModalTambahStok() {
  const daftarGedung = (appData.MASTER_GEDUNG || []).map(g => g.nama).join(" / ");
  const gedung = prompt(`Pilih Nama Gedung (${daftarGedung}):`, "Gedung Utama");
  if (!gedung) return;
  const kategori = prompt("Kategori Arsip (Arsip Aktif / Arsip Inaktif / Arsip Vital):", "Arsip Inaktif");
  const jumlah = parseInt(prompt("Jumlah Box / Folder:", "500")) || 500;
  const lokasi = prompt("Lokasi Penyimpanan / Nomor Rak:", "Ruang C - Rak 05");

  appData.STOK_ARSIP.push({
    id: Date.now(),
    gedung: gedung,
    bulan: "2026-11",
    kategori: kategori,
    jumlah: jumlah,
    satuan: "Box",
    lokasi: lokasi,
    kondisi: "Baik"
  });
  saveStorage();
  renderStokTable();
  renderRekapLaporan();
}

function openModalTambahMusnah() {
  const gedung = prompt("Nama Gedung:", "Gedung Utama");
  if (!gedung) return;
  const jenis = prompt("Jenis Arsip yang Direncanakan Musnah:", "Arsip Laporan Harian Proyek");
  const target = parseInt(prompt("Volume Target (Box):", "400")) || 400;
  const bulan = prompt("Bulan Rencana (misal: November):", "November");

  appData.RENCANA_MUSNAH.push({
    id: Date.now(),
    gedung: gedung,
    jenis: jenis,
    kurun: "2015 - 2018",
    jra: "JRA Teknis Pekerjaan Umum",
    target: target,
    bulan: bulan,
    status: "Rencana",
    realisasi: 0
  });
  saveStorage();
  renderMusnahTable();
  renderRekapLaporan();
}

// ==================== FILTERING & QUICK ACTIONS ====================
function applyFilters() {
  const periode = document.getElementById("filterPeriode").value;
  const gedung = document.getElementById("filterGedung").value;
  document.getElementById("currentPeriodLabel").textContent = `Tahun ${periode}`;

  if (gedung !== "SEMUA") {
    const item = appData.REKAP_GEDUNG.find(g => g.gedung.includes(gedung));
    if (item) {
      document.getElementById("kpiAktifVal").textContent = `${item.aktif}%`;
      document.getElementById("kpiInaktifVal").textContent = `${item.inaktif}%`;
      document.getElementById("kpiPinjamVal").textContent = `${item.pinjam}%`;
      document.getElementById("kpiKelolaVal").textContent = `${item.kelola}%`;
    }
  } else {
    document.getElementById("kpiAktifVal").textContent = "92%";
    document.getElementById("kpiInaktifVal").textContent = "88%";
    document.getElementById("kpiPinjamVal").textContent = "96%";
    document.getElementById("kpiKelolaVal").textContent = "90%";
  }
}

function updateQuickMusnah() {
  const bulan = document.getElementById("selectBulanMusnahQuick").value;
  const volEl = document.getElementById("quickMusnahVolume");
  if (bulan === "Oktober") {
    volEl.innerHTML = `2.350 <span class="text-xs font-normal text-slate-500">Box/Folder</span>`;
  } else if (bulan === "November") {
    volEl.innerHTML = `500 <span class="text-xs font-normal text-slate-500">Box/Folder</span>`;
  } else {
    volEl.innerHTML = `450 <span class="text-xs font-normal text-slate-500">Box/Folder</span>`;
  }
}

// ==================== EXPORT DATA ====================
function exportKPIToCSV() {
  let csvContent = "data:text/csv;charset=utf-8,ID,Indikator,Target,Bobot\n";
  appData.MASTER_KPI.forEach(row => {
    csvContent += `${row.id},"${row.indikator}",${row.target}%,${row.bobot}%\n`;
  });
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "master_kpi_bbws_cc.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function renderRekapLaporan() {
  const filterGedungEl = document.getElementById("rekapFilterGedung");
  const filterStatusEl = document.getElementById("rekapFilterStatus");
  const searchEl = document.getElementById("rekapSearchInput");
  const tbody = document.getElementById("tableRekapKonsolidasiBody");
  const tfoot = document.getElementById("tableRekapKonsolidasiFoot");
  const logBody = document.getElementById("tableRekapLogInputBody");
  if (!tbody || !tfoot) return;

  const masterGedung = appData.MASTER_GEDUNG || [];
  const rekapKpi = appData.REKAP_GEDUNG || [];
  const stokList = appData.STOK_ARSIP || [];
  const musnahList = appData.RENCANA_MUSNAH || [];
  const inputLogs = appData.INPUT_KPI || [];

  // Populate dropdown filter gedung sekali saja jika baru berisi 1 opsi
  if (filterGedungEl && filterGedungEl.options.length <= 1) {
    masterGedung.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g.nama;
      opt.textContent = `${g.kode} — ${g.nama}`;
      filterGedungEl.appendChild(opt);
    });
  }

  const selectedGedung = filterGedungEl ? filterGedungEl.value : "SEMUA";
  const selectedStatus = filterStatusEl ? filterStatusEl.value : "SEMUA";
  const keyword = searchEl ? searchEl.value.trim().toLowerCase() : "";

  // Gabungkan semua data per gedung
  const consolidated = masterGedung.map(g => {
    const kpi = rekapKpi.find(r => r.gedung === g.nama) || { aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" };
    const totalStok = stokList
      .filter(s => s.gedung === g.nama)
      .reduce((sum, s) => sum + (Number(s.jumlah) || 0), 0);
    const totalMusnah = musnahList
      .filter(m => m.gedung === g.nama)
      .reduce((sum, m) => sum + (Number(m.target) || 0), 0);
    const sudahUpdate = kpi.status !== "Belum Input" && (kpi.aktif > 0 || kpi.inaktif > 0 || kpi.pinjam > 0 || kpi.kelola > 0);
    return {
      kode: g.kode,
      nama: g.nama,
      petugas: g.petugas,
      aktif: kpi.aktif || 0,
      inaktif: kpi.inaktif || 0,
      pinjam: kpi.pinjam || 0,
      kelola: kpi.kelola || 0,
      statusKpi: kpi.status || "Belum Input",
      totalStok,
      totalMusnah,
      sudahUpdate
    };
  });

  // Hitung ringkasan global (9 gedung)
  const jumlahSudah = consolidated.filter(c => c.sudahUpdate).length;
  const jumlahBelum = consolidated.length - jumlahSudah;
  const persenSudah = consolidated.length ? Math.round((jumlahSudah / consolidated.length) * 100) : 0;
  const totalStokGlobal = stokList.reduce((s, x) => s + (Number(x.jumlah) || 0), 0);
  const totalMusnahGlobal = musnahList.reduce((s, x) => s + (Number(x.target) || 0), 0);
  const avgKpiGlobal = consolidated.length
    ? (consolidated.reduce((s, c) => s + c.kelola, 0) / consolidated.length).toFixed(1)
    : "0.0";

  const elSudah = document.getElementById("rekapCountSudah");
  const elPersenSudah = document.getElementById("rekapPersenSudah");
  const elBelum = document.getElementById("rekapCountBelum");
  const elListBelum = document.getElementById("rekapListBelum");
  const elStok = document.getElementById("rekapTotalStok");
  const elStokRow = document.getElementById("rekapTotalStokRow");
  const elMusnah = document.getElementById("rekapTotalMusnah");
  const elAvgKpi = document.getElementById("rekapAvgKpi");

  if (elSudah) elSudah.textContent = `${jumlahSudah} dari ${consolidated.length}`;
  if (elPersenSudah) elPersenSudah.textContent = `${persenSudah}% Kepatuhan pelaporan`;
  if (elBelum) elBelum.textContent = `${jumlahBelum} Gedung`;
  if (elListBelum) {
    const belumNames = consolidated.filter(c => !c.sudahUpdate).map(c => c.kode).join(", ");
    elListBelum.textContent = jumlahBelum > 0 ? `Kode: ${belumNames}` : "Semua gedung sudah update";
  }
  if (elStok) elStok.textContent = `${totalStokGlobal.toLocaleString("id-ID")} Box`;
  if (elStokRow) elStokRow.textContent = `${stokList.length} baris data stok tercatat`;
  if (elMusnah) elMusnah.textContent = `${totalMusnahGlobal.toLocaleString("id-ID")} Box`;
  if (elAvgKpi) elAvgKpi.textContent = `Rata-rata KPI Pengelolaan: ${avgKpiGlobal}%`;

  // Terapkan filter
  const filtered = consolidated.filter(c => {
    if (selectedGedung !== "SEMUA" && c.nama !== selectedGedung) return false;
    if (selectedStatus === "SUDAH" && !c.sudahUpdate) return false;
    if (selectedStatus === "BELUM" && c.sudahUpdate) return false;
    if (keyword && !(`${c.kode} ${c.nama} ${c.petugas}`.toLowerCase().includes(keyword))) return false;
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="py-6 text-center text-slate-400">Tidak ada data rekap yang sesuai filter.</td></tr>`;
    tfoot.innerHTML = "";
  } else {
    tbody.innerHTML = filtered.map(row => {
      const badge = row.sudahUpdate
        ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">${row.statusKpi}</span>`
        : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">Belum Input</span>`;
      return `
        <tr class="hover:bg-slate-50">
          <td class="py-2.5 px-3 font-mono font-bold text-blue-700">${row.kode}</td>
          <td class="py-2.5 px-3 font-semibold text-slate-800">${row.nama}</td>
          <td class="py-2.5 px-3 text-slate-600">${row.petugas}</td>
          <td class="py-2.5 px-2 text-center text-slate-700">${row.aktif}%</td>
          <td class="py-2.5 px-2 text-center text-slate-700">${row.inaktif}%</td>
          <td class="py-2.5 px-2 text-center text-slate-700">${row.pinjam}%</td>
          <td class="py-2.5 px-2 text-center text-slate-700">${row.kelola}%</td>
          <td class="py-2.5 px-3 text-right font-bold text-slate-800">${row.totalStok.toLocaleString("id-ID")} Box</td>
          <td class="py-2.5 px-3 text-right font-semibold text-amber-700">${row.totalMusnah.toLocaleString("id-ID")} Box</td>
          <td class="py-2.5 px-3 text-center">${badge}</td>
        </tr>
      `;
    }).join("");

    const sumStok = filtered.reduce((s, r) => s + r.totalStok, 0);
    const sumMusnah = filtered.reduce((s, r) => s + r.totalMusnah, 0);
    const avgA = (filtered.reduce((s, r) => s + r.aktif, 0) / filtered.length).toFixed(1);
    const avgI = (filtered.reduce((s, r) => s + r.inaktif, 0) / filtered.length).toFixed(1);
    const avgP = (filtered.reduce((s, r) => s + r.pinjam, 0) / filtered.length).toFixed(1);
    const avgK = (filtered.reduce((s, r) => s + r.kelola, 0) / filtered.length).toFixed(1);

    tfoot.innerHTML = `
      <tr>
        <td class="py-2.5 px-3" colspan="3">TOTAL / RATA-RATA (${filtered.length} Gedung)</td>
        <td class="py-2.5 px-2 text-center">${avgA}%</td>
        <td class="py-2.5 px-2 text-center">${avgI}%</td>
        <td class="py-2.5 px-2 text-center">${avgP}%</td>
        <td class="py-2.5 px-2 text-center">${avgK}%</td>
        <td class="py-2.5 px-3 text-right text-blue-700">${sumStok.toLocaleString("id-ID")} Box</td>
        <td class="py-2.5 px-3 text-right text-amber-800">${sumMusnah.toLocaleString("id-ID")} Box</td>
        <td class="py-2.5 px-3 text-center text-slate-500">-</td>
      </tr>
    `;
  }

  // Render Log Input Laporan Masuk
  if (logBody) {
    const filteredLogs = inputLogs.filter(l => {
      if (selectedGedung !== "SEMUA" && l.gedung !== selectedGedung) return false;
      if (keyword && !(`${l.gedung} ${l.petugas}`.toLowerCase().includes(keyword))) return false;
      return true;
    });

    if (filteredLogs.length === 0) {
      logBody.innerHTML = `<tr><td colspan="7" class="py-5 text-center text-slate-400">Belum ada log input laporan dari petugas gedung.</td></tr>`;
    } else {
      logBody.innerHTML = filteredLogs.map(l => `
        <tr class="hover:bg-slate-50">
          <td class="py-2 px-3 font-mono text-slate-600">${l.tanggal}</td>
          <td class="py-2 px-3 font-semibold text-slate-800">${l.gedung}</td>
          <td class="py-2 px-3 text-slate-700">${l.petugas}</td>
          <td class="py-2 px-3 text-slate-600">${l.indikator}</td>
          <td class="py-2 px-3 text-center font-bold text-blue-700">${l.realisasi}</td>
          <td class="py-2 px-3 text-center text-slate-600">${l.target}</td>
          <td class="py-2 px-3 text-blue-600 truncate max-w-[200px]">
            ${l.bukti ? `<a href="${l.bukti}" target="_blank" class="underline hover:text-blue-800">${l.bukti}</a>` : "-"}
          </td>
        </tr>
      `).join("");
    }
  }
}

function exportFullReportExcel() {
  const masterGedung = appData.MASTER_GEDUNG || [];
  const rekapKpi = appData.REKAP_GEDUNG || [];
  const stokList = appData.STOK_ARSIP || [];
  const musnahList = appData.RENCANA_MUSNAH || [];
  const inputLogs = appData.INPUT_KPI || [];

  let lines = [];
  lines.push("REKAP KONSOLIDASI KEARSIPAN - BBWS CIMANUK CISANGGARUNG (2026)");
  lines.push("");
  lines.push("1. REKAP KONSOLIDASI PER GEDUNG");
  lines.push("Kode,Nama Gedung,Penanggung Jawab,Email,KPI Aktif (%),KPI Inaktif (%),Layanan Pinjam (%),Pengelolaan (%),Total Stok (Box),Usul Musnah (Box),Status");

  masterGedung.forEach(g => {
    const kpi = rekapKpi.find(r => r.gedung === g.nama) || { aktif: 0, inaktif: 0, pinjam: 0, kelola: 0, status: "Belum Input" };
    const totalStok = stokList.filter(s => s.gedung === g.nama).reduce((sum, s) => sum + (Number(s.jumlah) || 0), 0);
    const totalMusnah = musnahList.filter(m => m.gedung === g.nama).reduce((sum, m) => sum + (Number(m.target) || 0), 0);
    lines.push(`"${g.kode}","${g.nama}","${g.petugas}","${g.email}",${kpi.aktif},${kpi.inaktif},${kpi.pinjam},${kpi.kelola},${totalStok},${totalMusnah},"${kpi.status}"`);
  });

  lines.push("");
  lines.push("2. REKAP STOK PENGELOLAAN ARSIP");
  lines.push("Nama Gedung,Periode/Arsip,Kategori,Jumlah,Satuan,Lokasi,Kondisi");
  stokList.forEach(s => {
    lines.push(`"${s.gedung}","${s.bulan}","${s.kategori}",${s.jumlah},"${s.satuan}","${s.lokasi}","${s.kondisi}"`);
  });

  lines.push("");
  lines.push("3. REKAP RENCANA PEMUSNAHAN ARSIP");
  lines.push("Nama Gedung,Jenis Arsip,Kurun Waktu,Dasar JRA,Target (Box),Bulan,Status,Realisasi (Box)");
  musnahList.forEach(m => {
    lines.push(`"${m.gedung}","${m.jenis}","${m.kurun}","${m.jra}",${m.target},"${m.bulan}","${m.status}",${m.realisasi}`);
  });

  lines.push("");
  lines.push("4. LOG INPUT LAPORAN PETUGAS");
  lines.push("Tanggal,Nama Gedung,Petugas,Indikator,Realisasi,Target,Bukti Dukung");
  inputLogs.forEach(l => {
    lines.push(`"${l.tanggal}","${l.gedung}","${l.petugas}","${l.indikator}","${l.realisasi}","${l.target}","${l.bukti || ""}"`);
  });

  const csvBlob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(csvBlob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "rekap_lengkap_kearsipan_2026.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}



// ==================== SDM & KONVERSI TARGET BERJENJANG ====================
const sdmGedungData = [
  { kode: "GD-PST", gedung: "Gedung Arsip Pusat", wilayah: "Pusat", sdm: 6, targetPerOrang: 20 },
  { kode: "GD-WLA", gedung: "Gedung Arsip Barat", wilayah: "Wilayah A", sdm: 4, targetPerOrang: 25 },
  { kode: "GD-WLB", gedung: "Gedung Arsip Timur", wilayah: "Wilayah B", sdm: 2, targetPerOrang: 25 },
  { kode: "GD-WLC", gedung: "Gedung Arsip Selatan", wilayah: "Wilayah C", sdm: 4, targetPerOrang: 50 },
  { kode: "GD-UTR", gedung: "Gedung Arsip Utara", wilayah: "Pusat Utara", sdm: 2, targetPerOrang: 20 }
];

function renderSDMTargetTable() {
  const tbody = document.getElementById("tableSDMTargetBody");
  if (!tbody) return;

  let totalSDM = 0;
  let totalTargetGedung = 0;

  tbody.innerHTML = sdmGedungData.map((row, idx) => {
    const targetGedung = row.sdm * row.targetPerOrang;
    const konversiPusat = targetGedung * 10; // 10 Indikator
    totalSDM += row.sdm;
    totalTargetGedung += targetGedung;

    return `
      <tr class="hover:bg-slate-50">
        <td class="py-2.5 px-3 font-semibold text-slate-800"><span class="font-mono text-indigo-600 mr-1">${row.kode}</span> ${row.gedung}</td>
        <td class="py-2.5 px-3 text-slate-600">${row.wilayah}</td>
        <td class="py-2.5 px-3 text-center">
          <input type="number" min="1" value="${row.sdm}" onchange="updateSDMRow(${idx}, 'sdm', this.value)" class="w-16 p-1 text-center border border-slate-300 rounded font-bold text-slate-800">
        </td>
        <td class="py-2.5 px-3 text-center">
          <input type="number" min="1" value="${row.targetPerOrang}" onchange="updateSDMRow(${idx}, 'targetPerOrang', this.value)" class="w-16 p-1 text-center border border-slate-300 rounded font-bold text-blue-700">
        </td>
        <td class="py-2.5 px-3 text-right font-bold text-emerald-700">${targetGedung.toLocaleString('id-ID')} Box/Bln</td>
        <td class="py-2.5 px-3 text-right font-bold text-indigo-700">${konversiPusat.toLocaleString('id-ID')} Unit (10 Indikator)</td>
      </tr>
    `;
  }).join("");

  const avgTarget = totalSDM > 0 ? Math.round(totalTargetGedung / totalSDM) : 0;
  const elGedung = document.getElementById("cardJumlahGedung");
  const elSDM = document.getElementById("cardTotalSDM");
  const elTargetOrg = document.getElementById("cardTargetPerOrang");
  const elTargetPusat = document.getElementById("cardTargetPusatTotal");
  const elCountG = document.getElementById("sdmTotalGedungCount");
  const elCountO = document.getElementById("sdmTotalOrangCount");

  if (elGedung) elGedung.textContent = `${sdmGedungData.length} Gedung`;
  if (elSDM) elSDM.textContent = `${totalSDM} Orang`;
  if (elTargetOrg) elTargetOrg.textContent = `${avgTarget} Box/Bln`;
  if (elTargetPusat) elTargetPusat.textContent = `${totalTargetGedung.toLocaleString('id-ID')} Box/Bln`;
  if (elCountG) elCountG.textContent = sdmGedungData.length;
  if (elCountO) elCountO.textContent = totalSDM;
}

function updateSDMRow(idx, field, val) {
  const num = parseInt(val, 10);
  if (!isNaN(num) && num >= 1) {
    sdmGedungData[idx][field] = num;
    renderSDMTargetTable();
  }
}

// ==================== RENCANA PENYUSUTAN / PEMUSNAHAN 5 TAHUN ====================
const rencana5TahunData = [
  { tahun: "2026", program: "Penyusutan Arsip Keuangan & UPB I 2026", cakupan: "Wilayah A, B, C & Pusat", volume: 2350, status: "Berjalan" },
  { tahun: "2027", program: "Pemindahan Arsip Inaktif Proyek 2018-2022", cakupan: "Gedung Barat & Timur", volume: 2800, status: "Direncanakan" },
  { tahun: "2028", program: "Pemusnahan Arsip Fasilitatif & Kepegawaian", cakupan: "Seluruh Gedung (5 Gedung)", volume: 3100, status: "Direncanakan" },
  { tahun: "2029", program: "Usul Serah Arsip Statis ke ANRI Pusat", cakupan: "Pusat & Wilayah A", volume: 1500, status: "Direncanakan" },
  { tahun: "2030", program: "Evaluasi & Pemusnahan Siklus 5 Tahunan", cakupan: "Seluruh Gedung (5 Gedung)", volume: 3500, status: "Direncanakan" }
];

function renderRencana5Tahun() {
  const tbody = document.getElementById("tableRencana5TahunBody");
  if (!tbody) return;

  tbody.innerHTML = rencana5TahunData.map(item => `
    <tr class="hover:bg-slate-50">
      <td class="py-2.5 px-3 font-mono font-bold text-indigo-700">${item.tahun}</td>
      <td class="py-2.5 px-3 font-semibold text-slate-800">${item.program}</td>
      <td class="py-2.5 px-3 text-slate-600">${item.cakupan}</td>
      <td class="py-2.5 px-3 text-right font-bold text-slate-800">${item.volume.toLocaleString('id-ID')} Box</td>
      <td class="py-2.5 px-3 text-center">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.status === 'Berjalan' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}">
          ${item.status}
        </span>
      </td>
    </tr>
  `).join("");
}


// ==================== HAK AKSES: ADMIN PUSAT VS ADMIN 9 GEDUNG ====================
let currentAdminRole = "PUSAT";

function switchAdminRole(role) {
  currentAdminRole = role;
  const isPusat = role === "PUSAT";

  // Sembunyikan/tampilkan menu pengelolaan sesuai hak akses
  const adminOnlyNavs = ["nav-beranda", "nav-kpi", "nav-stok", "nav-musnah", "nav-laporan", "nav-sdm-target", "nav-anri-rekap", "nav-database"];
  adminOnlyNavs.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (isPusat) {
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    }
  });

  // Update label user di sidebar
  const userLabel = document.getElementById("userRoleName");
  if (userLabel) {
    userLabel.textContent = isPusat ? "Admin Pusat (Kelola)" : `Admin ${role} (Input)`;
  }

  // Jika Admin Gedung, paksa ke halaman Input Data & kunci pilihan gedungnya
  const inputGedungSelect = document.getElementById("inputGedungSelect");
  if (!isPusat) {
    switchTab("input-data");
    if (inputGedungSelect) {
      inputGedungSelect.value = role;
      inputGedungSelect.disabled = true;
    }
  } else {
    if (inputGedungSelect) {
      inputGedungSelect.disabled = false;
    }
    switchTab("beranda");
  }
}

// Perbarui data SDM agar mencakup 9 Gedung Arsip
if (typeof sdmGedungData !== "undefined") {
  sdmGedungData.length = 0;
  sdmGedungData.push(
    { kode: "G01", gedung: "Gedung Utama", wilayah: "Pusat", sdm: 6, targetPerOrang: 20 },
    { kode: "G02", gedung: "Gedung OP A Yani", wilayah: "A Yani", sdm: 4, targetPerOrang: 25 },
    { kode: "G03", gedung: "Gedung OP Evakuasi", wilayah: "Evakuasi", sdm: 2, targetPerOrang: 25 },
    { kode: "G04", gedung: "Gedung PJPA Evakuasi", wilayah: "Evakuasi", sdm: 4, targetPerOrang: 50 },
    { kode: "G05", gedung: "Gedung Cipanas", wilayah: "Cipanas", sdm: 2, targetPerOrang: 20 },
    { kode: "G06", gedung: "Gedung Jati Gede", wilayah: "Jatigede", sdm: 3, targetPerOrang: 25 },
    { kode: "G07", gedung: "Gedung Rentang", wilayah: "Rentang", sdm: 3, targetPerOrang: 25 },
    { kode: "G08", gedung: "Gedung Ciledug (PJSA)", wilayah: "Ciledug", sdm: 2, targetPerOrang: 20 },
    { kode: "G09", gedung: "Gedung Satker Bendungan A Yani", wilayah: "A Yani", sdm: 2, targetPerOrang: 20 }
  );
  if (typeof renderSDMTargetTable === "function") {
    renderSDMTargetTable();
  }
}


// ==================== LOGIN & LOGOUT ADMIN ====================
function handleLogin(e) {
  e.preventDefault();
  const role = document.getElementById("loginRoleSelect").value;
  const pass = document.getElementById("loginPassword").value.trim();

  if (role === "PUSAT") {
    if (pass !== "pu2026") {
      alert("Password salah! Untuk Admin Pusat, gunakan password: pu2026");
      return;
    }
  } else {
    const gedungList = (appData && appData.MASTER_GEDUNG) ? appData.MASTER_GEDUNG : defaultData.MASTER_GEDUNG;
    const gedungObj = gedungList.find(g => g.nama === role);
    if (!gedungObj) {
      alert("Akun gedung tidak ditemukan!");
      return;
    }
    if (pass.toUpperCase() !== gedungObj.kode.toUpperCase()) {
      alert(`Password salah! Untuk ${gedungObj.nama}, masukkan Kode Gedung: ${gedungObj.kode}`);
      return;
    }
  }

  const overlay = document.getElementById("loginOverlay");
  if (overlay) overlay.classList.add("hidden");

  const roleSwitcher = document.getElementById("roleSwitcher");
  if (roleSwitcher) {
    roleSwitcher.value = role;
    // Kunci roleSwitcher jika bukan Admin Pusat
    roleSwitcher.disabled = (role !== "PUSAT");
  }

  switchAdminRole(role);
}

function logoutAdmin() {
  const overlay = document.getElementById("loginOverlay");
  if (overlay) overlay.classList.remove("hidden");
}
