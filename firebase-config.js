// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB-rBN3MtKiSsZTqy_uCLMrt26YO4AG_sA",
    authDomain: "inventory-31f11.firebaseapp.com",
    projectId: "inventory-31f11",
    storageBucket: "inventory-31f11.firebasestorage.app",
    messagingSenderId: "304342972275",
    appId: "1:304342972275:web:a26d9cde6f8da227043706",
    databaseURL: "https://inventory-31f11-default-rtdb.europe-west1.firebasedatabase.app"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();