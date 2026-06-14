'use strict';

window.PRODUK_UI = (() => {
  const productLists = document.querySelectorAll('[data-produk-list]');

  function createProductCard(product) {
    const { escapeHtml, getPriceLabel, getStatusLabel } = window.APP_UTILS;
    const isSold = product.status === 'sold';
    const soldClass = isSold ? ' produk-card-sold' : '';
    const buttonLabel = isSold ? 'Stok Habis' : 'Detail Produk >';
    const disabledAttribute = isSold ? ' disabled aria-disabled="true"' : '';

    return `
      <article class="produk-card${soldClass}">
        <span class="produk-status">${getStatusLabel(product.status)}</span>
        <figure class="produk-image">
          <img src="${escapeHtml(product.thumbnail)}" alt="${escapeHtml(product.name)}" loading="lazy" />
        </figure>
        <div class="produk-body">
          <h3>${escapeHtml(product.name)}</h3>
          <p class="produk-price">${getPriceLabel(product)}</p>
          <button class="produk-button" type="button" data-produk-id="${product.id}"${disabledAttribute}>
            ${buttonLabel}
          </button>
        </div>
      </article>
    `;
  }

  function renderProducts() {
    productLists.forEach((productList) => {
      const listType = productList.dataset.produkList;
      const products = listType === 'featured'
        ? window.APP_DATA.products.slice(0, 4)
        : window.APP_DATA.products;

      productList.innerHTML = products.map(createProductCard).join('');
    });
  }

  function bindProductClick() {
    productLists.forEach((productList) => {
      productList.addEventListener('click', (event) => {
        const productButton = event.target.closest('[data-produk-id]');
        if (!productButton) return;
        window.MODAL_PRODUK_UI.open(productButton.dataset.produkId);
      });
    });
  }

  function init() {
    renderProducts();
    bindProductClick();
  }

  return { init };
})();
