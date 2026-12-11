import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


const firebaseConfig = {

    apiKey: "AIzaSyCEIxEn2YHZC31rOyIPG1j06tSwmXZu39Q",

    authDomain: "ecommers-website-fd2cd.firebaseapp.com",

    projectId: "ecommers-website-fd2cd",

    storageBucket: "ecommers-website-fd2cd.firebasestorage.app",

    messagingSenderId: "615554663831",

    appId: "1:615554663831:web:644d256b32733a010fb0d2"

};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firebase Authentication
const auth = getAuth(app);


// Firestore Database
const db = getFirestore(app);


// Export
export {
    auth,
    db
};