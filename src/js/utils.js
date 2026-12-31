/**
 * @fileoverview Function-function untuk filter, sorting, dan validasi peminjaman.
 * @module utils
 */

/**
 * Opsi filter peralatan.
 * @typedef {Object} FilterOptions
 * @property {string} [query='']  Input nama peralatan
 * @property {string} [category='all']  Kategori peralatan.
 * @property {boolean} [onlyInStock=false]  Hanya tampilkan peralatan yang tersedia.
 */

/**
 * Menyaring peralatan berdasarkan nama, kategori, dan stok.
 * @param {import('./data.js').Equipment[]} equipments  Daftar peralatan.
 * @param {FilterOptions} options  Kriteria penyaringan.
 * @returns {import('./data.js').Equipment[]} Daftar peralatan hasil filter.
 */
export function filterEquipments(
  equipments,
  { query = "", category = "all", onlyInStock = false },
) {
  return equipments.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchCategory = category === "all" || item.category === category;
    const matchStock = !onlyInStock || item.stock > 0;

    return matchSearch && matchCategory && matchStock;
  });
}

/**
 * Berfungsi untuk mengurutkan peralatan berdasarkan nama.
 * @param {import('./data.js').Equipment[]} equipments  Daftar peralatan.
 * @param {'az' | 'za'} [sortBy='az']  Urutan A-Z atau Z-A.
 * @returns {import('./data.js').Equipment[]} Daftar peralatan terurut.
 */
export function sortEquipments(equipments, sortBy = "az") {
  return [...equipments].sort((a, b) => {
    if (sortBy === "az") return a.name.localeCompare(b.name);
    if (sortBy === "za") return b.name.localeCompare(a.name);
    return 0;
  });
}

/**
 * Berfungsi untuk memvalidasi format NIM mahasiswa.
 * @param {string} nim  NIM yang akan divalidasi.
 * @returns {boolean} True jika terdiri dari 8–12 digit angka.
 */
export function validateNIM(nim) {
  const nimRegex = /^[0-9]{8,12}$/;
  return nimRegex.test(nim.trim());
}

/**
 * Berfungsi untuk memvalidasi jumlah peminjaman terhadap stok tersedia.
 * @param {number|string} quantity  Jumlah peralatan yang akan dipinjam.
 * @param {number} maxStock  Stok maksimum yang tersedia.
 * @returns {boolean} True jika jumlah valid dan tidak melebihi stok.
 */
export function validateQuantity(quantity, maxStock) {
  const amount = Number(quantity);
  return (
    Number.isFinite(amount) &&
    Number.isInteger(amount) &&
    amount > 0 &&
    amount <= maxStock
  );
}
