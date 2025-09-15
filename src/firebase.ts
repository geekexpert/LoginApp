// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
    apiKey: "AIzaSyARDN9TLk9eWKRO28Gwmg73cGJdniqlhjM",
    authDomain: "myapi-c9287.firebaseapp.com",
    projectId: "myapi-c9287",
    storageBucket: "myapi-c9287.firebasestorage.app",
    messagingSenderId: "181132822295",
    appId: "1:181132822295:web:95863cb814e8d829ae9952",
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
