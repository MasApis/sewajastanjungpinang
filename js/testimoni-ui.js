'use strict';

window.TESTIMONI_UI = (() => {
  const testimoniList = document.querySelector('#testimoni-list');
  const testimoniNav = document.querySelector('#testimoni-nav');

  let testimoniData = [];
  let activePage = 0;

  function renderEmptyState() {
    if (!testimoniList || !testimoniNav) return;

    testimoniList.innerHTML = `
      <article class="testimoni-empty">
        <i class="fa-regular fa-comment-dots" aria-hidden="true"></i>
        <h3>Belum ada testimoni</h3>
        <p>Jadilah pelanggan pertama yang memberikan testimoni.</p>
      </article>
    `;

    testimoniNav.innerHTML = '';
  }

  function renderTestimonials() {
    if (!testimoniList || !testimoniNav) return;

    if (testimoniData.length === 0) {
      renderEmptyState();
      return;
    }

    const { escapeHtml } = window.APP_UTILS;
    const perPage = window.APP_DATA.testimoniPerPage;
    const totalPages = Math.ceil(testimoniData.length / perPage);
    const startIndex = activePage * perPage;
    const visibleTestimonials = testimoniData.slice(startIndex, startIndex + perPage);

    testimoniList.innerHTML = visibleTestimonials.map((testimonial) => `
      <article class="testimoni-card">
        <i class="fa-regular fa-circle-user" aria-hidden="true"></i>
        <h3>${escapeHtml(testimonial.nama)}</h3>
        <p class="testimoni-stars" aria-label="Rating ${testimonial.rating} dari 5">
          ${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}
        </p>
        <p class="testimoni-text">${escapeHtml(testimonial.pesan)}</p>
      </article>
    `).join('');

    if (totalPages <= 1) {
      testimoniNav.innerHTML = '';
      return;
    }

    const dots = Array.from({ length: totalPages }, (_, index) => `
      <button
        class="testimoni-dot ${index === activePage ? 'active' : ''}"
        type="button"
        data-testimoni-page="${index}"
        aria-label="Halaman testimoni ${index + 1}"
      ></button>
    `).join('');

    testimoniNav.innerHTML = `
      <button class="testimoni-prev" type="button" data-testimoni-prev aria-label="Testimoni sebelumnya">
        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
      </button>

      ${dots}

      <button class="testimoni-next" type="button" data-testimoni-next aria-label="Testimoni berikutnya">
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
    `;
  }

  function goToPreviousPage() {
    const totalPages = Math.ceil(testimoniData.length / window.APP_DATA.testimoniPerPage);
    activePage = (activePage - 1 + totalPages) % totalPages;
    renderTestimonials();
  }

  function goToNextPage() {
    const totalPages = Math.ceil(testimoniData.length / window.APP_DATA.testimoniPerPage);
    activePage = (activePage + 1) % totalPages;
    renderTestimonials();
  }

  function goToPage(page) {
    activePage = Number(page);
    renderTestimonials();
  }

  function setData(dataBaru) {
    testimoniData = dataBaru;
    activePage = 0;
    renderTestimonials();
  }

  function bindNavigation() {
    if (!testimoniNav) return;

    testimoniNav.addEventListener('click', (event) => {
      const prevButton = event.target.closest('[data-testimoni-prev]');
      const nextButton = event.target.closest('[data-testimoni-next]');
      const pageButton = event.target.closest('[data-testimoni-page]');

      if (prevButton) goToPreviousPage();
      if (nextButton) goToNextPage();
      if (pageButton) goToPage(pageButton.dataset.testimoniPage);
    });
  }

  function init() {
    renderTestimonials();
    bindNavigation();
  }

  return {
    init,
    setData
  };
})();