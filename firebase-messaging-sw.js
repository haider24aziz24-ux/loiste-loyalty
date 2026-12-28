importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBYb-fDKcIsWJS75S-H6Dwh5PJ6U_kynw0",
  authDomain: "loiste-demo.firebaseapp.com",
  projectId: "loiste-demo",
  storageBucket: "loiste-demo.firebasestorage.app",
  messagingSenderId: "976686111197",
  appId: "1:976686111197:web:52133cc105235b9474fe34"
});

firebase.messaging();
