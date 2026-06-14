'use strict';

const firebaseConfig = {
  apiKey: "AIzaSyCHwlk9PYIgHp-RZOd6hLez92RP6SInBmg",
  authDomain: "sewajastanjungpinang-3d496.firebaseapp.com",
  projectId: "sewajastanjungpinang-3d496",
  storageBucket: "sewajastanjungpinang-3d496.firebasestorage.app",
  messagingSenderId: "503209472306",
  appId: "1:503209472306:web:7ff042afd14ff85efd272b"
};

firebase.initializeApp(firebaseConfig);

window.DB_FIREBASE = firebase.firestore();

console.log('Firebase berhasil terhubung:', window.DB_FIREBASE);