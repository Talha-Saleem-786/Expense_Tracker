importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyD7tPN1d2pVevz5krgB2g3pQNhci6qwR3g",
  authDomain: "expensetracker-9d4e8.firebaseapp.com",
  projectId: "expensetracker-9d4e8",
  storageBucket: "expensetracker-9d4e8.firebasestorage.app",
  messagingSenderId: "535021594905",
  appId: "1:535021594905:web:721f64445a695d3c477d88",
  measurementId: "G-RW6DM4ZWSY"
};



firebase.initializeApp(firebaseConfig);
const mssg=firebase.messaging();