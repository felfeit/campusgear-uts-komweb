import {
  getEquipments,
  saveEquipments,
  getBorrowings,
  saveBorrowings,
} from "./storage.js";
import {
  filterEquipments,
  sortEquipments,
  validateNIM,
  validateQuantity,
} from "./utils.js";
import {
  renderCatalog,
  updateEquipmentsCount,
  populateEquipmentDropdown,
  updateStockDisplay,
  showFeedback,
  renderBorrowingHistory,
} from "./dom.js";

document.addEventListener("DOMContentLoaded", () => {
  // Logika katalog
  const catalogGrid = document.getElementById("catalog-grid");
  if (catalogGrid) {
    const allEquipments = getEquipments();

    const updateCatalog = () => {
      const searchInput = document.getElementById("search-input");
      const categorySelect = document.getElementById("category-select");
      const sortSelect = document.getElementById("sort-select");
      const stockCheckbox = document.getElementById("stock-checkbox");
      const equipmentCountText = document.getElementById("equipment-count");

      const searchValue = searchInput ? searchInput.value : "";
      const categoryValue = categorySelect ? categorySelect.value : "all";
      const sortValue = sortSelect ? sortSelect.value : "az";
      const onlyInStock = stockCheckbox ? stockCheckbox.checked : false;

      let filtered = filterEquipments(allEquipments, {
        query: searchValue,
        category: categoryValue,
        onlyInStock: onlyInStock,
      });

      filtered = sortEquipments(filtered, sortValue);

      renderCatalog(filtered, catalogGrid);
      updateEquipmentsCount(filtered.length, equipmentCountText);
    };

    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const sortSelect = document.getElementById("sort-select");
    const stockCheckbox = document.getElementById("stock-checkbox");

    if (searchInput) searchInput.addEventListener("input", updateCatalog);
    if (categorySelect)
      categorySelect.addEventListener("change", updateCatalog);
    if (sortSelect) sortSelect.addEventListener("change", updateCatalog);
    if (stockCheckbox) stockCheckbox.addEventListener("change", updateCatalog);

    catalogGrid.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-pinjam")) {
        const equipmentId = e.target.getAttribute("data-id");
        if (equipmentId) {
          window.location.href = `peminjaman.html?id=${equipmentId}`;
        }
      }
    });

    updateCatalog();
  }

  // Logika formulir peminjaman
  const loanForm = document.getElementById("loan-form");
  if (loanForm) {
    const equipments = getEquipments();
    const equipmentSelect = document.getElementById("equipment-select");
    const stockInfoContainer = document.getElementById("stock-info-container");
    const stockAvailableCount = document.getElementById(
      "stock-available-count",
    );
    const feedbackMessage = document.getElementById("feedback-message");

    const urlParams = new URLSearchParams(window.location.search);
    const selectedIdFromUrl = urlParams.get("id");

    populateEquipmentDropdown(equipments, equipmentSelect, selectedIdFromUrl);

    if (selectedIdFromUrl) {
      const selectedEquipment = equipments.find(
        (equipment) => equipment.id === selectedIdFromUrl,
      );
      if (selectedEquipment) {
        updateStockDisplay(
          selectedEquipment,
          stockInfoContainer,
          stockAvailableCount,
        );
      }
    }

    if (equipmentSelect) {
      equipmentSelect.addEventListener("change", (e) => {
        const equipmentId = e.target.value;
        const selectedEquipment = equipments.find(
          (equipment) => equipment.id === equipmentId,
        );
        updateStockDisplay(
          selectedEquipment,
          stockInfoContainer,
          stockAvailableCount,
        );
      });
    }

    loanForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nim = document.getElementById("nim-input").value;
      const name = document.getElementById("name-input").value;
      const equipmentId = equipmentSelect.value;
      const quantityInput = document.getElementById("quantity-input").value;

      if (!nim.trim()) {
        showFeedback(feedbackMessage, "NIM wajib diisi.", "error");
        return;
      }

      if (!/^\d+$/.test(nim.trim())) {
        showFeedback(feedbackMessage, "NIM hanya boleh berisi angka.", "error");
        return;
      }

      if (!validateNIM(nim)) {
        showFeedback(
          feedbackMessage,
          "NIM harus terdiri dari 8 hingga 12 digit angka.",
          "error",
        );
        return;
      }

      if (!name.trim()) {
        showFeedback(
          feedbackMessage,
          "Nama lengkap peminjam wajib diisi.",
          "error",
        );
        return;
      }

      if (!equipmentId) {
        showFeedback(
          feedbackMessage,
          "Silakan pilih peralatan yang ingin dipinjam.",
          "error",
        );
        return;
      }

      const equipment = equipments.find((item) => item.id === equipmentId);
      if (!equipment) {
        showFeedback(
          feedbackMessage,
          "Peralatan yang dipilih tidak ditemukan. Silakan pilih peralatan lain.",
          "error",
        );
        return;
      }

      if (equipment.stock <= 0) {
        showFeedback(
          feedbackMessage,
          "Stok peralatan ini sedang habis. Silakan pilih peralatan lain.",
          "error",
        );
        return;
      }

      if (!quantityInput.trim()) {
        showFeedback(
          feedbackMessage,
          "Jumlah peminjaman wajib diisi.",
          "error",
        );
        return;
      }

      const quantity = Number(quantityInput);
      if (!Number.isFinite(quantity)) {
        showFeedback(
          feedbackMessage,
          "Jumlah peminjaman harus berupa angka.",
          "error",
        );
        return;
      }

      if (quantity <= 0) {
        showFeedback(
          feedbackMessage,
          "Jumlah peminjaman minimal 1 unit.",
          "error",
        );
        return;
      }

      if (!Number.isInteger(quantity)) {
        showFeedback(
          feedbackMessage,
          "Jumlah peminjaman harus berupa bilangan bulat.",
          "error",
        );
        return;
      }

      if (
        quantity > equipment.stock ||
        !validateQuantity(quantity, equipment.stock)
      ) {
        showFeedback(
          feedbackMessage,
          `Jumlah yang diminta melebihi stok. Maksimal ${equipment.stock} unit tersedia.`,
          "error",
        );
        return;
      }

      // Kurangi stok peralatan
      equipment.stock -= quantity;
      if (equipment.stock === 0) {
        equipment.status = "Habis";
      }
      saveEquipments(equipments);

      // Simpan data peminjaman
      const borrowings = getBorrowings();
      const newBorrowing = {
        id: `BORROW-${Date.now()}`,
        nim: nim.trim(),
        borrowerName: name.trim(),
        equipmentId: equipment.id,
        equipmentName: equipment.name,
        quantity,
        date: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        status: "Dipinjam",
      };

      borrowings.push(newBorrowing);
      saveBorrowings(borrowings);

      showFeedback(
        feedbackMessage,
        "Peminjaman berhasil diajukan! Mengalihkan ke halaman riwayat...",
        "success",
      );

      setTimeout(() => {
        window.location.href = "riwayat.html";
      }, 1500);
    });
  }

  // Logika riwayat peminjaman
  const borrowingsContainer = document.getElementById("borrowings-container");
  if (borrowingsContainer) {
    const borrowings = getBorrowings();
    const equipments = getEquipments();
    const feedbackMessage = document.getElementById("feedback-message");

    // Tampilkan riwayat awal
    renderBorrowingHistory(borrowings, borrowingsContainer, equipments);

    // Tangani pembatalan peminjaman
    borrowingsContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-cancel")) {
        const borrowingId = e.target.getAttribute("data-id");
        const borrowing = borrowings.find((item) => item.id === borrowingId);

        if (!borrowing || borrowing.status === "Dibatalkan") {
          return; // Mencegah pemulihan stok lebih dari sekali.
        }

        // Ubah status peminjaman menjadi "Dibatalkan".
        borrowing.status = "Dibatalkan";
        saveBorrowings(borrowings);

        // Kembalikan stok peralatan.
        const equipment = equipments.find(
          (item) => item.id === borrowing.equipmentId,
        );
        if (equipment) {
          equipment.stock += borrowing.quantity;
          if (equipment.stock > 0) {
            equipment.status = "Tersedia";
          }
          saveEquipments(equipments);
        }

        // Perbarui riwayat dan tampilkan pesan berhasil.
        renderBorrowingHistory(borrowings, borrowingsContainer, equipments);
        showFeedback(
          feedbackMessage,
          `Peminjaman [${borrowing.id}] berhasil dibatalkan. Stok peralatan "${borrowing.equipmentName}" dikembalikan sejumlah ${borrowing.quantity} unit.`,
          "success",
        );
      }
    });
  }
});
