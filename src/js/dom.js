/**
 * @fileoverview Berfungsi untuk merender dan memperbarui tampilan pada UI.
 * @module dom
 */

/**
 * Berfungsi untuk merender katalog peralatan dan empty state.
 * @param {import('./data.js').Equipment[]} equipments Daftar peralatan.
 * @param {HTMLElement|null} containerElement Elemen wadah katalog.
 * @returns {void}
 */
export function renderCatalog(equipments, containerElement) {
  if (!containerElement) return;

  // Jika tidak ada peralatan yang ditemukan, tampilkan empty state
  if (equipments.length === 0) {
    containerElement.innerHTML = `
      <div class="empty-state">
        <h3>Peralatan Tidak Ditemukan</h3>
        <p>Coba gunakan kata kunci lain atau sesuaikan kategori pilihan Anda.</p>
      </div>
    `;
    return;
  }

  containerElement.innerHTML = equipments
    .map((item) => {
      const isAvailable = item.stock > 0;
      const badgeClass = isAvailable ? "available" : "unavailable";
      const badgeText = isAvailable ? "Tersedia" : "Habis";

      return `
      <div class="equipment-card" data-id="${item.id}">
        <div class="equipment-image-container">
          <span class="status-badge ${badgeClass}">${badgeText}</span>
          <img src="${item.image}" alt="${item.name}">
        </div>
        <h3 class="equipment-title">${item.name}</h3>
        <p class="equipment-category">${item.category}</p>
        <p class="equipment-stock">Sisa stok: <strong>${item.stock}</strong></p>
        <button
          class="btn-primary btn-pinjam"
          data-id="${item.id}"
          ${!isAvailable ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ""}
        >
          ${isAvailable ? "Pinjam peralatan" : "Stok habis"}
        </button>
      </div>
    `;
    })
    .join("");
}

/**
 * Berfungsi untuk memperbarui jumlah peralatan yang ditampilkan.
 * @param {number} count Jumlah peralatan.
 * @param {HTMLElement|null} countElement Elemen indikator jumlah.
 * @returns {void}
 */
export function updateEquipmentsCount(count, countElement) {
  if (countElement) {
    countElement.textContent = `${count} peralatan`;
  }
}

/**
 * Berfungsi untuk mengisi dropdown pilihan peralatan.
 * @param {import('./data.js').Equipment[]} equipments Daftar peralatan.
 * @param {HTMLSelectElement|null} selectElement Elemen dropdown.
 * @param {string|null} [selectedEquipmentId=null] ID peralatan terpilih.
 * @returns {void}
 */
export function populateEquipmentDropdown(
  equipments,
  selectElement,
  selectedEquipmentId = null,
) {
  if (!selectElement) return;

  const optionsHTML = equipments
    .map((item) => {
      const isSelected = item.id === selectedEquipmentId ? "selected" : "";
      const isDisabled = item.stock === 0 ? "disabled" : "";

      return `<option value="${item.id}" ${isSelected} ${isDisabled}>${item.name}</option>`;
    })
    .join("");

  selectElement.innerHTML = `
    <option value="" ${!selectedEquipmentId ? "selected" : ""} disabled>Pilih Peralatan</option>
    ${optionsHTML}
  `;
}

/**
 * Berfungsi untuk memperbarui tampilan informasi stok peralatan.
 * @param {import('./data.js').Equipment|undefined} equipment Data peralatan terpilih.
 * @param {HTMLElement|null} containerElement Elemen wadah informasi stok.
 * @param {HTMLElement|null} countElement Elemen jumlah stok.
 * @returns {void}
 */
export function updateStockDisplay(equipment, containerElement, countElement) {
  if (!containerElement || !countElement) return;

  if (equipment) {
    countElement.textContent = equipment.stock;
    containerElement.style.display = "block";
  } else {
    containerElement.style.display = "none";
  }
}

/**
 * Berfungsi untuk menampilkan pesan feedback kepada pengguna.
 * @param {HTMLElement|null} element Elemen pesan feedback.
 * @param {string} message Isi pesan.
 * @param {'error'|'success'} [type='error'] Jenis pesan.
 * @returns {void}
 */
export function showFeedback(element, message, type = "error") {
  if (!element) return;

  element.className = `feedback-message ${type}`;
  element.textContent = message;
  element.style.display = "block";
  element.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/**
 * Berfungsi untuk merender tabel riwayat peminjaman atau empty state.
 * @param {import('./storage.js').Borrowing[]} borrowings Daftar transaksi peminjaman.
 * @param {HTMLElement|null} containerElement Elemen wadah riwayat.
 * @param {import('./data.js').Equipment[]} [equipments=[]] Data peralatan untuk gambar riwayat.
 * @returns {void}
 */
export function renderBorrowingHistory(
  borrowings,
  containerElement,
  equipments = [],
) {
  if (!containerElement) return;

  if (borrowings.length === 0) {
    containerElement.innerHTML = `
      <div class="empty-state">
        <i data-lucide="history" style="width: 40px; height: 40px; color: var(--color-text-muted); margin-bottom: 0.75rem;"></i>
        <h3>Belum ada riwayat peminjaman</h3>
        <p>Anda belum memiliki riwayat peminjaman peralatan. Silakan ajukan peminjaman melalui katalog atau formulir peminjaman.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  const rowsHTML = borrowings
    .map((item) => {
      const isBorrowed = item.status === "Dipinjam";
      const statusBadgeClass = isBorrowed ? "active" : "cancelled";

      const equipment = equipments.find(
        (entry) => entry.id === item.equipmentId,
      );
      const imageSrc = equipment ? equipment.image : "./public/images/Proyektor.png";

      return `
      <tr>
        <td>
          <span class="transaction-id">${item.id}</span>
        </td>
        <td>
          <div class="user-cell">
            <span class="user-name">${item.borrowerName}</span>
            <span class="user-nim">${item.nim}</span>
          </div>
        </td>
        <td>
          <div class="equipment-cell">
            <div class="table-thumb-box">
              <img src="${imageSrc}" alt="${item.equipmentName}" class="table-thumb-img">
            </div>
            <span class="equipment-name">${item.equipmentName}</span>
          </div>
        </td>
        <td>
          <span class="quantity-text">${item.quantity} unit</span>
        </td>
        <td>
          <span class="date-text">${item.date}</span>
        </td>
        <td>
          <span class="badge-status ${statusBadgeClass}">
            ${item.status}
          </span>
        </td>
        <td>
          <button 
            class="btn-cancel" 
            data-id="${item.id}"
            ${!isBorrowed ? "disabled" : ""}
          >
            ${isBorrowed ? "Batalkan peminjaman" : "Dibatalkan"}
          </button>
        </td>
      </tr>
    `;
    })
    .join("");

  containerElement.innerHTML = `
    <div class="table-responsive">
      <table class="borrowings-table">
        <thead>
          <tr>
            <th>ID Transaksi</th>
            <th>Peminjam</th>
            <th>Peralatan</th>
            <th>Jumlah</th>
            <th>Tanggal</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
    </div>
  `;
}
