// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlrpiZArIyezDRZoGpMT1CHNjRt947_cA",
  authDomain: "greenplant-16f95.firebaseapp.com",
  projectId: "greenplant-16f95",
  storageBucket: "greenplant-16f95.firebasestorage.app",
  messagingSenderId: "362352716293",
  appId: "1:362352716293:web:3d4ac1cf550a6f93478a6c",
  measurementId: "G-J6PDC2WRZB"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);