'use strict';

window.TESTIMONI_FIREBASE = (() => {
  const form = document.querySelector('#testimoni-form');
  const inputNama = document.querySelector('#testimoni-nama');
  const inputRating = document.querySelector('#testimoni-rating');
  const inputPesan = document.querySelector('#testimoni-pesan');
  const statusText = document.querySelector('#testimoni-status');

  const collectionName = 'testimoni';

  function setStatus(message, type = 'info') {
    if (!statusText) return;

    statusText.textContent = message;
    statusText.dataset.status = type;
  }

  function bersihkanInput() {
    if (!form) return;
    form.reset();
  }

  function ambilDataForm() {
    return {
      nama: inputNama.value.trim(),
      rating: Number(inputRating.value),
      pesan: inputPesan.value.trim()
    };
  }

  function validasiData(data) {
    if (!data.nama) {
      return 'Nama wajib diisi.';
    }

    if (!data.rating || data.rating < 1 || data.rating > 5) {
      return 'Rating wajib dipilih.';
    }

    if (!data.pesan) {
      return 'Testimoni wajib diisi.';
    }

    if (data.pesan.length < 10) {
      return 'Testimoni minimal 10 karakter.';
    }

    return '';
  }

  async function simpanTestimoni(event) {
    event.preventDefault();

    const data = ambilDataForm();
    const pesanError = validasiData(data);

    if (pesanError) {
      setStatus(pesanError, 'error');
      return;
    }

    try {
      setStatus('Mengirim testimoni...', 'loading');

      await window.DB_FIREBASE.collection(collectionName).add({
        nama: data.nama,
        rating: data.rating,
        pesan: data.pesan,
        status: 'published',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      bersihkanInput();
      setStatus('Testimoni berhasil dikirim. Terima kasih!', 'success');
    } catch (error) {
      console.error('Gagal mengirim testimoni:', error);
      setStatus('Gagal mengirim testimoni. Coba lagi nanti.', 'error');
    }
  }

  function ambilTestimoniRealtime() {
    if (!window.DB_FIREBASE || !window.TESTIMONI_UI) return;

    window.DB_FIREBASE
      .collection(collectionName)
      .orderBy('createdAt', 'desc')
      .limit(12)
      .onSnapshot((snapshot) => {
        const dataTestimoni = snapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            nama: data.nama || 'Pelanggan',
            rating: Number(data.rating) || 5,
            pesan: data.pesan || ''
          };
        });

        window.TESTIMONI_UI.setData(dataTestimoni);
      }, (error) => {
        console.error('Gagal mengambil testimoni:', error);
        setStatus('Gagal memuat testimoni.', 'error');
      });
  }

  function init() {
    if (form) {
      form.addEventListener('submit', simpanTestimoni);
    }

    ambilTestimoniRealtime();
  }

  return { init };
})();