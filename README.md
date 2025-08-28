# Luxious Couture - Boutique de Mode sur Mesure

![Luxious Couture Logo](/images/logo.svg)

## 📋 Aperçu

Luxious Couture est une plateforme e-commerce moderne pour une marque de mode proposant des vêtements sur mesure et prêt-à-porter. Le site est développé avec Vite, HTML, CSS et JavaScript, avec une approche PWA (Progressive Web App) pour une expérience utilisateur optimale.

## ✨ Fonctionnalités

- 🌍 Multilingue (Français, Anglais, Wolof)
- 🛍️ Catalogue produits avec filtres
- ✂️ Commandes sur mesure
- 🛒 Panier d'achat
- 📱 Design responsive
- 🌓 Thème clair/sombre
- 🔒 Espace administrateur sécurisé
- 📊 Tableau de bord de statistiques
- 📱 Installation sur l'écran d'accueil (PWA)

## 🚀 Installation

1. Cloner le dépôt :
   ```bash
   git clone [URL_DU_REPO]
   cd project
   ```

2. Installer les dépendances :
   ```bash
   npm install
   ```

3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

4. Pour la production :
   ```bash
   npm run build
   npm run preview
   ```

## 🛠️ Technologies utilisées

- ⚡ Vite
- 🌐 HTML5 / CSS3 / JavaScript
- 📱 PWA (Service Worker, Manifest)
- 💾 Stockage local (localStorage)
- 🎨 Design moderne et responsive

## 📂 Structure du projet

```
project/
├── css/            # Fichiers de style
├── images/         # Images du site
├── js/             # Fichiers JavaScript
│   ├── admin.js    # Gestion de l'administration
│   ├── app.js      # Logique principale
│   ├── cart.js     # Gestion du panier
│   └── ...
├── public/         # Fichiers statiques
├── index.html      # Point d'entrée
└── package.json    # Dépendances et scripts
```

## 🔒 Accès Administrateur

L'accès à l'interface d'administration se fait via un lien dans le footer. Les identifiants sont gérés via le fichier de configuration.

## 🌍 Déploiement

Le site est déployé sur Vercel pour une performance optimale. Les mises à jour sur la branche `main` déclenchent un déploiement automatique.

## 📝 Licence

Ce projet est sous licence [MIT](LICENSE).

## ✉️ Contact

Pour toute question, veuillez nous contacter à [ashsthiam28@gmail.com]
