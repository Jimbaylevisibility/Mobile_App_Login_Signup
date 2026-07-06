import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Replace with your Firebase Console web app credentials
const firebaseConfig = {
  apiKey: "AIzaSyC47nkICHga8hTN7cgCRiIg4N4yJk-9X8g",
  authDomain: "gameappauth.firebaseapp.com",
  projectId: "gameappauth",
  messagingSenderId: "529337246755",
  appId: "1:529337246755:android:96a2690300ec6f82ebbd96"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth with persistent device storage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});