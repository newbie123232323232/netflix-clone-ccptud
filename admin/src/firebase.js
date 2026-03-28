import firebase from 'firebase/app';
import 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: 'netflix-clone-3553f.firebaseapp.com',
  projectId: 'netflix-clone-3553f',
  storageBucket: 'netflix-clone-3553f.firebasestorage.app',
  messagingSenderId: '238884783532',
  appId: '1:238884783532:web:1dc355a0024e71f380a609',
  measurementId: 'G-FESVVTKLD4',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const storage = firebase.storage();

export default storage;
