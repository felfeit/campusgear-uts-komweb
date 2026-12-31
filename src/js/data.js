/**
 * @fileoverview Menyediakan data-data peralatan yang masih static
 * @module data
 */

/**
 * @typedef {Object} Equipment
 * @property {string} id - Identifier unik object peralatan.
 * @property {string} name - Nama peralatan.
 * @property {string} category - Kategori peralatan.
 * @property {number} stock - Jumlah peralatan yang tersedia.
 * @property {string} status - Status ketersediaan peralatan.
 * @property {string} image - Path directory gambar peralatan.
 */

/**
 * Daftar 9 peralatan
 *
 * @type {Equipment[]}
 */
export const equipments = [
  {
    id: "PRJ-01",
    name: "Proyektor",
    category: "Elektronik",
    stock: 3,
    status: "Tersedia",
    image: "./public/images/Proyektor.png",
  },
  {
    id: "CAM-01",
    name: "Kamera",
    category: "Fotografi",
    stock: 2,
    status: "Tersedia",
    image: "./public/images/Kamera.png",
  },
  {
    id: "RTR-01",
    name: "Router",
    category: "Jaringan",
    stock: 3,
    status: "Tersedia",
    image: "./public/images/Router.png",
  },
  {
    id: "MLT-01",
    name: "Multimeter",
    category: "Elektronik",
    stock: 4,
    status: "Tersedia",
    image: "./public/images/Multimeter.png",
  },
  {
    id: "TRP-01",
    name: "Tripod",
    category: "Aksesori",
    stock: 5,
    status: "Tersedia",
    image: "./public/images/Tripod.png",
  },
  {
    id: "SPK-01",
    name: "Speaker Portable",
    category: "Audio",
    stock: 2,
    status: "Tersedia",
    image: "./public/images/Speaker.png",
  },
  {
    id: "003-01",
    name: "Microphone Wireless",
    category: "Audio",
    stock: 4,
    status: "Tersedia",
    image: "./public/images/Microphone Wireless.png",
  },
  {
    id: "003-02",
    name: "Softbox Lighting",
    category: "Fotografi",
    stock: 5,
    status: "Tersedia",
    image: "./public/images/Softbox Lighting.png",
  },
  {
    id: "003-03",
    name: "Gimbal Stabilizer",
    category: "Videografi",
    stock: 6,
    status: "Tersedia",
    image: "./public/images/Gimbal Stabilizer.png",
  },
];
