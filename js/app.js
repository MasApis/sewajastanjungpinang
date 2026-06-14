'use strict';

function initApp() {
  window.NAVBAR_UI.init();
  window.MODAL_PRODUK_UI.init();
  window.PRODUK_UI.init();
  window.TESTIMONI_UI.init();

  if (window.TESTIMONI_FIREBASE) {
    window.TESTIMONI_FIREBASE.init();
  }
}

initApp();