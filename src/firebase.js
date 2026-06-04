import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAjXApVsrtA6L1f4oKjKbEaL6VkGkRmBik",
    authDomain: "sneha-c1183.firebaseapp.com",
    projectId: "sneha-c1183",
    storageBucket: "sneha-c1183.firebasestorage.app",
    messagingSenderId: "967108869395",
    appId: "1:967108869395:web:7ce423dc9c7e3c072f2ee6",
    measurementId: "G-SE00179MY8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();