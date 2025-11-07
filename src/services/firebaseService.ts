import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyD7tPN1d2pVevz5krgB2g3pQNhci6qwR3g",
  authDomain: "expensetracker-9d4e8.firebaseapp.com",
  projectId: "expensetracker-9d4e8",
  storageBucket: "expensetracker-9d4e8.firebasestorage.app",
  messagingSenderId: "535021594905",
  appId: "1:535021594905:web:721f64445a695d3c477d88",
  measurementId: "G-RW6DM4ZWSY"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export function configureNotification() {
  Notification.requestPermission().then((permission) => {
    console.log("Notification permission:", permission);

    if (permission === "granted") {
      getToken(messaging)
        .then((currentToken) => {
          if (currentToken) {
            console.log("FCM Token:", currentToken);
          } else {
            console.log("No registration token available.");
          }
        })
        .catch((err) => {
          console.error("An error occurred while retrieving token. ", err);
        });
    }
  });
}
