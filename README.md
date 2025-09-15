# SudoNano 🎮

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/) [![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=flat&logo=vue.js&logoColor=white)](https://vuejs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat&logo=socket.io&logoColor=white)](https://socket.io/) [![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)](https://www.mysql.com/)

Une nouvelle approche du Sudoku en ligne avec une dimension multijoueur compétitive, intégrant un système de bonus et malus stratégique.

## 📖 Description

SudoNano révolutionne le Sudoku traditionnel en proposant une expérience multijoueur en temps réel où les joueurs s'affrontent sur une grille identique. L'objectif reste simple : être le premier à compléter la grille, mais la stratégie prend une nouvelle dimension grâce aux **SuDoCoins** et aux mécaniques de bonus/malus.

### ✨ Fonctionnalités principales

-   **🏠 Mode Solo** : Expérience classique du Sudoku pour s'entraîner
-   **👥 Mode Multijoueur Privé** : Créez des salons privés et affrontez vos amis
-   **🪙 Système SuDoCoins** : Gagnez des points en complétant lignes, colonnes et blocs
-   **⚡ Bonus & Malus** : Utilisez vos points pour vous aider ou gêner vos adversaires
-   **📱 Design Responsive** : Compatible mobile, tablette et desktop

## 🎯 Système de jeu

### SuDoCoins 🪙

Gagnez 1 SuDoCoin à chaque fois que vous complétez :

-   Une ligne complète
-   Une colonne complète
-   Un bloc 3×3 complet

### Arsenal tactique ⚔️

#### Malus (4 SuDoCoins)

-   **🌫️ Brouillage** : Floute un bloc 3×3 chez un adversaire pendant 5 secondes
-   **🚫 Blocage** : Empêche un adversaire de remplir des cases pendant 5 secondes
-   **❌ Suppression** : Supprime une case chez un adversaire (et retire ses points associés)

#### Bonus (6-10 SuDoCoins)

-   **🎯 Remplissage** (6 SuDoCoins) : Remplit automatiquement une case de votre grille
-   **👁️ Vision** (10 SuDoCoins) : Observez la grille d'un adversaire pendant 6 secondes

## 🚀 Installation

### Prérequis

-   Node.js (version 16+)
-   MySQL
-   npm ou yarn

### Configuration

1.  **Clonez le repository**

```bash
git clone [URL_DU_PROJET]
cd sudonano

```

2.  **Installation des dépendances**

Backend :

```bash
cd backend
npm install

```

Frontend :

```bash
cd frontend
npm install

```

3.  **Configuration de la base de données**

```sql
-- Créez une base de données MySQL
CREATE DATABASE sudonano;

-- Les tables doivent étre crée en éxécutant creationBaseDonnee.sql

```

### 🏃‍♂️ Lancement

1.  **Démarrage du backend**

```bash
cd backend
npm start

```

2.  **Démarrage du frontend**

```bash
cd frontend
npm run dev

```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Architecture technique

### Stack technologique

-   **Frontend** : Vue.js 3 + TypeScript + Pinia
-   **Backend** : Node.js + Express.js + HTTPS
-   **Base de données** : MySQL
-   **Communication temps réel** : Socket.io + WebSockets
-   **Génération de grilles** : API externe (youdosudoku.com)

### Structure du projet

```
sudonano/
├── backend/
│   ├── app.js              # Serveur HTTPS principal
│   ├── cert/               # Certificats SSL
│   ├── config/             # Configuration base de données
│   ├── controllers/        # Logique métier
│   ├── models/             # Accès base de données
│   ├── routes/             # Définition des routes API
│   ├── socket.js           # Gestion Socket.io
└── frontend/
    ├── src/
    │   ├── assets/         # CSS
    │   ├── components/     # Composants Vue.js
    │   ├── engine/         # Logique de jeu Sudoku
    │   ├── models/         # Modèles de données
    │   ├── pages/          # Pages de l'application
    │   ├── router/         # Navigation et authentification
    │   ├── services/       # Interactions backend
    │   ├── stores/         # États Pinia
    │   ├── App.vue         # Composant racine
    │   └── main.ts         # Point d'entrée TypeScript
    └── public/             # Image
```

### Communication temps réel

SudoNano utilise Socket.io pour une communication bidirectionnelle instantanée :

-   **Salons privés** : Système de rooms pour isoler les parties
-   **Synchronisation** : État de jeu partagé en temps réel
-   **Bonus/Malus** : Application immédiate des effets entre joueurs

## 👨‍💻 Équipe de développement

-   **Mael SILVESTRE-SIAZ**
-   **Salomé AMENOUCHE** 
-   **Hariniaina Itokiana RAKOTONDRAMANANA**

Projet étudiant réalisé dans le cadre du BUT Informatique - IUT Lyon 1