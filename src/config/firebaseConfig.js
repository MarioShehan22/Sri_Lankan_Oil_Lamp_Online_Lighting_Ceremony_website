import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyClq73q6FTA_LeGERxit4SEKWQbRDKer_Y",
    authDomain: "oil-lamp-ceremony.firebaseapp.com",
    projectId: "oil-lamp-ceremony",
    storageBucket: "oil-lamp-ceremony.firebasestorage.app",
    messagingSenderId: "449097386512",
    appId: "1:449097386512:web:f8eeaaaf2905de52899895",
    measurementId: "G-2R6ZDZDT67",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);