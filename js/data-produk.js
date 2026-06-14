'use strict';

window.APP_DATA = {
  whatsappNumber: '6283152347759',
  testimoniPerPage: 3,
  products: [
    {
      id: 1,
      name: 'Jas Formal Slim Fit',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal dengan potongan slim fit, bahan premium, nyaman digunakan untuk berbagai acara formal seperti wisuda, interview, dan foto studio.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Maroon', 'Hitam', 'Navy'],
      images: ['assets/images/product-suit-slim-01.webp', 'assets/images/product-suit-slim-02.webp', 'assets/images/product-suit-slim-03.webp'],
      thumbnail: 'assets/images/product-suit-slim-01.webp'
    },
    {
      id: 2,
      name: 'One Set Jas Formal',
      category: 'One Set',
      price: 'Rp 120.000',
      status: 'ready',
      description: 'Satu set jas lengkap untuk tampilan formal yang lebih rapi. Cocok untuk wisuda, acara kantor, dan undangan resmi.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
      colors: ['Cream', 'Hitam', 'Navy'],
      images: ['assets/images/product-set-formal-01.webp', 'assets/images/product-set-formal-02.webp', 'assets/images/product-set-formal-03.webp'],
      thumbnail: 'assets/images/product-set-formal-01.webp'
    },
    {
      id: 3,
      name: 'Dasi Formal',
      category: 'Aksesoris',
      price: 'Rp 15.000',
      status: 'ready',
      description: 'Dasi formal dengan bahan premium untuk melengkapi tampilan jas agar terlihat lebih rapi dan elegan.',
      sizes: ['Standar'],
      colors: ['Maroon', 'Hitam', 'Navy'],
      images: ['assets/images/product-tie-01.webp'],
      thumbnail: 'assets/images/product-tie-01.webp'
    },
    {
      id: 4,
      name: 'Sepatu Formal Hitam',
      category: 'Sepatu',
      price: 'Rp 50.000',
      status: 'ready',
      description: 'Sepatu formal hitam untuk melengkapi tampilan jas. Stok dapat berubah sesuai ketersediaan di toko.',
      sizes: ['39', '40', '41', '42', '43'],
      colors: ['Hitam'],
      images: ['assets/images/product-shoes-formal-01.webp'],
      thumbnail: 'assets/images/product-shoes-formal-01.webp'
    },
    {
      id: 5,
      name: 'Jas Formal Maroon',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal warna maroon yang cocok untuk tampilan elegan pada acara resmi, wisuda, interview, dan foto formal.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Maroon', 'Hitam'],
      images: ['assets/images/product-suit-maroon-01.webp', 'assets/images/product-suit-maroon-02.webp'],
      thumbnail: 'assets/images/product-suit-maroon-01.webp'
    },
    {
      id: 6,
      name: 'Jas Formal Classic',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal classic dengan potongan regular fit, nyaman digunakan dan cocok untuk berbagai jenis tubuh.',
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: ['Hitam', 'Navy'],
      images: ['assets/images/product-suit-classic-01.webp', 'assets/images/product-suit-classic-02.webp'],
      thumbnail: 'assets/images/product-suit-classic-01.webp'
    },
    {
      id: 7,
      name: 'Jas Formal Premium',
      category: 'Atasan',
      price: 'Rp 90.000',
      status: 'ready',
      description: 'Jas formal premium dengan tampilan lebih mewah dan rapi untuk acara spesial.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Hitam', 'Maroon'],
      images: ['assets/images/product-suit-premium-01.webp', 'assets/images/product-suit-premium-02.webp'],
      thumbnail: 'assets/images/product-suit-premium-01.webp'
    },
    {
      id: 8,
      name: 'Jas Formal Navy',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal warna navy elegan, pilihan terbaik untuk acara resmi dan foto formal.',
      sizes: ['M', 'L', 'XL'],
      colors: ['Navy'],
      images: ['assets/images/product-suit-navy-01.webp', 'assets/images/product-set-formal-03.webp'],
      thumbnail: 'assets/images/product-suit-navy-01.webp'
    },
    {
      id: 9,
      name: 'One Set Premium',
      category: 'One Set',
      price: 'Rp 140.000',
      status: 'ready',
      description: 'One set premium untuk tampilan formal yang lebih lengkap dan rapi.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Hitam', 'Navy'],
      images: ['assets/images/product-set-formal-02.webp', 'assets/images/product-shoes-formal-01.webp'],
      thumbnail: 'assets/images/product-set-formal-02.webp'
    },
    {
      id: 10,
      name: 'Jas Formal Hitam',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal hitam klasik, pilihan fleksibel untuk berbagai kebutuhan formal dari wisuda hingga interview.',
      sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
      colors: ['Hitam'],
      images: ['assets/images/hero-suits.webp', 'assets/images/about-suit.webp'],
      thumbnail: 'assets/images/hero-suits.webp'
    },
    {
      id: 11,
      name: 'Jas Formal Modern',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal modern dengan model rapi untuk menunjang penampilan pada berbagai acara.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Maroon', 'Hitam'],
      images: ['assets/images/product-suit-slim-02.webp', 'assets/images/product-suit-maroon-02.webp'],
      thumbnail: 'assets/images/product-suit-slim-02.webp'
    },
    {
      id: 12,
      name: 'Jas Formal Elegant',
      category: 'Atasan',
      price: 'Rp 75.000',
      status: 'ready',
      description: 'Jas formal elegan yang nyaman digunakan dan mudah dipadukan dengan aksesoris formal.',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Maroon', 'Hitam'],
      images: ['assets/images/product-suit-slim-03.webp', 'assets/images/product-suit-classic-02.webp'],
      thumbnail: 'assets/images/product-suit-slim-03.webp'
    }
  ]
};
