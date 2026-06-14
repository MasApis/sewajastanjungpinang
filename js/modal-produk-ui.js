'use strict';

window.MODAL_PRODUK_UI = (() => {
  const modal = document.querySelector('[data-modal-produk]');
  const panel = document.querySelector('[data-modal-panel]');
  const imageWrap = document.querySelector('[data-modal-image]');
  const thumbs = document.querySelector('[data-modal-thumbs]');
  const productName = document.querySelector('[data-modal-name]');
  const category = document.querySelector('[data-modal-category]');
  const price = document.querySelector('[data-modal-price]');
  const status = document.querySelector('[data-modal-status]');
  const description = document.querySelector('[data-modal-description]');
  const sizeSelect = document.querySelector('[data-size-select]');
  const colorSelect = document.querySelector('[data-color-select]');
  const rentButton = document.querySelector('[data-rent-button]');
  const galleryPrev = document.querySelector('[data-gallery-prev]');
  const galleryNext = document.querySelector('[data-gallery-next]');

  let activeProduct = null;
  let activeImageIndex = 0;
  let lastFocusedElement = null;

  function renderGallery() {
    if (!activeProduct || !imageWrap || !thumbs) return;

    const currentImage = activeProduct.images[activeImageIndex];
    const { escapeHtml } = window.APP_UTILS;

    imageWrap.innerHTML = `
      <img src="${escapeHtml(currentImage)}" alt="${escapeHtml(activeProduct.name)} tampilan ${activeImageIndex + 1}" loading="lazy" />
    `;

    thumbs.innerHTML = activeProduct.images.map((image, index) => `
      <button
        class="modal-thumb"
        type="button"
        aria-label="Lihat gambar ${index + 1} ${escapeHtml(activeProduct.name)}"
        aria-selected="${index === activeImageIndex}"
        data-image-index="${index}"
      >
        <img src="${escapeHtml(image)}" alt="Thumbnail ${escapeHtml(activeProduct.name)} ${index + 1}" loading="lazy" />
      </button>
    `).join('');
  }

  function open(productId) {
    if (!modal) return;

    const selectedProduct = window.APP_UTILS.getProductById(productId);
    if (!selectedProduct || selectedProduct.status === 'sold') return;

    activeProduct = selectedProduct;
    activeImageIndex = 0;
    lastFocusedElement = document.activeElement;

    productName.textContent = activeProduct.name;
    category.textContent = activeProduct.category;
    price.textContent = window.APP_UTILS.getPriceLabel(activeProduct);
    description.textContent = activeProduct.description;
    status.textContent = window.APP_UTILS.getModalStatusLabel(activeProduct.status);
    status.className = `status-badge ${activeProduct.status === 'ready' ? 'status-ready' : 'status-sold'}`;

    window.APP_UTILS.fillSelect(sizeSelect, activeProduct.sizes);
    window.APP_UTILS.fillSelect(colorSelect, activeProduct.colors);
    renderGallery();

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    panel.focus();
  }

  function close() {
    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  function changeGallery(direction) {
    if (!activeProduct) return;

    const totalImages = activeProduct.images.length;
    activeImageIndex = (activeImageIndex + direction + totalImages) % totalImages;
    renderGallery();
  }

  function rentViaWhatsapp() {
    if (!activeProduct) return;

    const message = [
      `Halo admin, saya ingin menyewa *${activeProduct.name}*.`,
      `Kategori: ${activeProduct.category}`,
      `Ukuran: ${sizeSelect.value}`,
      `Warna: ${colorSelect.value}`,
      `Harga: ${window.APP_UTILS.getPriceLabel(activeProduct)}`,
      'Apakah masih tersedia?'
    ].join('\n');

    window.open(
      `https://wa.me/${window.APP_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  function init() {
    if (!modal) return;

    modal.addEventListener('click', (event) => {
      if (event.target.matches('[data-modal-close]')) close();
    });

    thumbs.addEventListener('click', (event) => {
      const thumbButton = event.target.closest('[data-image-index]');
      if (!thumbButton) return;
      activeImageIndex = Number(thumbButton.dataset.imageIndex);
      renderGallery();
    });

    galleryPrev.addEventListener('click', () => changeGallery(-1));
    galleryNext.addEventListener('click', () => changeGallery(1));
    rentButton.addEventListener('click', rentViaWhatsapp);

    document.addEventListener('keydown', (event) => {
      if (!modal.classList.contains('open')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') changeGallery(-1);
      if (event.key === 'ArrowRight') changeGallery(1);
    });
  }

  return { init, open };
})();
