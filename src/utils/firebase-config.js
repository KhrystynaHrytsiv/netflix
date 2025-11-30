import {initializeApp} from "firebase/app";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
    apiKey: "AIzaSyDTvtDnkXZzUKVGN6vXggs33yoKrahwg0A",
    authDomain: "react-netflix-cbfd4.firebaseapp.com",
    projectId: "react-netflix-cbfd4",
    storageBucket: "react-netflix-cbfd4.firebasestorage.app",
    messagingSenderId: "307405206288",
    appId: "1:307405206288:web:e8bc1b6602597eab352b95",
    measurementId: "G-3MGHQF28PS"
};

const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app);