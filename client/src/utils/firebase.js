
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ai-interview-agent-8d29c.firebaseapp.com",
  projectId: "ai-interview-agent-8d29c",
  storageBucket: "ai-interview-agent-8d29c.firebasestorage.app",
  messagingSenderId: "623936800627",
  appId: "1:623936800627:web:1edff27d6fdc1cbfac2706"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}