/**
 * @fileoverview Bertanggung jawab sebagai Single Source of Truth, dimana semua operasi read, write, transaksi, dan operasi lainnya harus melalui modul ini agar data tetap konsisten.
 * @module storage
 */

import { equipments } from "./data.js";

/**
 * Key yang digunakan untuk penyimpanan data pada localStorage.
 * @enum {string}
 */
const STORAGE_KEYS = {
  EQUIPMENTS: "campusgear_equipments",
  BORROWINGS: "campusgear_borrowings",
};

/**
 * Mengambil data array peralatan dari localStorage.
 *
 * @returns {import('./data.js').Equipment[]} Mengembalikan data array peralatan.
 */
export function getEquipments() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EQUIPMENTS);
    if (!data) {
      saveEquipments(equipments);
      return equipments;
    }
    const parsed = JSON.parse(data);
    let updated = false;
    const normalized = parsed.map((item) => {
      if (typeof item.image === "string" && item.image.startsWith("/images/")) {
        updated = true;
        return { ...item, image: `./public${item.image}` };
      }
      return item;
    });
    if (updated) {
      saveEquipments(normalized);
    }
    return normalized;
  } catch (error) {
    console.error("Gagal mengambil data peralatan:", error);
    return equipments;
  }
}

/**
 * Menyimpan array peralatan ke localStorage.
 *
 * @param {import('./data.js').Equipment[]} equipments Membutuhkan array data peralatan terbaru yang akan disimpan.
 * @returns {void}
 */
export function saveEquipments(equipments) {
  try {
    localStorage.setItem(STORAGE_KEYS.EQUIPMENTS, JSON.stringify(equipments));
  } catch (error) {
    console.error("Gagal menyimpan data peralatan:", error);
  }
}
/**
 * @typedef {Object} Borrowing
 * @property {string} id  ID transaksi peminjaman.
 * @property {string} nim  NIM peminjam
 * @property {string} borrowerName  Nama lengkap mahasiswa peminjam.
 * @property {string} equipmentId  ID peralatan yang dipinjam.
 * @property {string} equipmentName  Nama peralatan yang dipinjam.
 * @property {number} quantity  Jumlah peralatan yang dipinjam.
 * @property {string} date  Tanggal transaksi peminjaman.
 * @property {"Dipinjam" | "Dibatalkan"} status  Status peminjaman.
 */

/**
 * Mengambil seluruh riwayat transaksi peminjaman dari localStorage.
 *
 * @returns {Borrowing[]} Mengembalikan daftar peminjaman.
 */
export function getBorrowings() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BORROWINGS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Gagal mengambil data riwayat:", error);
    return [];
  }
}

/**
 * Menyimpan daftar riwayat transaksi peminjaman ke localStorage.
 *
 * @param {Borrowing[]} borrowings  Daftar transaksi peminjaman yang akan disimpan.
 * @returns {void}
 */
export function saveBorrowings(borrowings) {
  try {
    localStorage.setItem(STORAGE_KEYS.BORROWINGS, JSON.stringify(borrowings));
  } catch (error) {
    console.error("Gagal menyimpan data riwayat:", error);
  }
}
