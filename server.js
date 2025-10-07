// Importer le framework Express
const express = require('express');
const path = require('path');

// Créer une instance de l'application Express
const app = express();

// Définir le port. Utiliser le port fourni par l'environnement (pour Render) ou 3000 par défaut (local)
const PORT = process.env.PORT || 3000;

// Middleware pour servir les fichiers statiques depuis le dossier 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Démarrer le serveur et écouter les requêtes sur le port défini
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});