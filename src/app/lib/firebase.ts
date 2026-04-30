import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// إعدادات مشروع MenuJo الخاص بك
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "menujo-7c0e0.firebaseapp.com",
  projectId: "menujo-7c0e0",
  storageBucket: "menujo-7c0e0.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "menujo-7c0e0"
};

// تهيئة التطبيق مع التأكد من عدم تكرار التشغيل (بسبب Hot Reload في الماك)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };