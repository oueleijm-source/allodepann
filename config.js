// Configuration d'AlloDépann Maison
window.ALLO_CONFIG = {
  // Comptes gérant (connexion e-mail + mot de passe, créés dans Firebase › Authentication)
  admins: ["oueleijm@gmail.com", "kablanhonore48@gmail.com"],

  // Numéro AlloDépann affiché aux clients et aux artisans (les numéros des uns et des autres sont masqués)
  contact: "07 13 69 35 88 / 07 48 34 52 68",
  pay: ["Wave", "Orange Money"],

  // Numéro WhatsApp qui reçoit l'alerte du client après chaque nouvelle demande
  whatsapp: "07 48 34 52 68",

  // Base de données partagée (projet Firebase allodepann-8a517)
  firebase: {
    apiKey: "AIzaSyApm-pKI79IyNue-q4gzEs1JWVJEjqPqJI",
    authDomain: "allodepann-8a517.firebaseapp.com",
    projectId: "allodepann-8a517",
    storageBucket: "allodepann-8a517.firebasestorage.app",
    messagingSenderId: "457957932926",
    appId: "1:457957932926:web:5ebe79d6c83c2ca46cfd2f"
  }
};
