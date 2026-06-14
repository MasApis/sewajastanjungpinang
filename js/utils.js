'use strict';

window.APP_UTILS = {
  escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  },

  getProductById(productId) {
    return window.APP_DATA.products.find((product) => product.id === Number(productId));
  },

  getPriceLabel(product) {
    return `${product.price} / Hari`;
  },

  getStatusLabel(status) {
    return status === 'ready' ? 'Tersedia' : 'Sold Out';
  },

  getModalStatusLabel(status) {
    return status === 'ready' ? 'Tersedia (Ready)' : 'Tidak Tersedia';
  },

  fillSelect(selectElement, options) {
    if (!selectElement) return;

    selectElement.innerHTML = options
      .map((option) => `<option value="${this.escapeHtml(option)}">${this.escapeHtml(option)}</option>`)
      .join('');
  }
};
