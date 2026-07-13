import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD4Zvm8ih2jI7KzM9miq1_8R1vXqmxY_m0",
  authDomain: "blog-application-ec803.firebaseapp.com",
  projectId: "blog-application-ec803",
  storageBucket: "blog-application-ec803.firebasestorage.app",
  messagingSenderId: "408915262328",
  appId: "1:408915262328:web:b15e80ebc6e9f13cc7668d",
  measurementId: "G-R1JDQBB36S"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);