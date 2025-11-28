# [E-Todo] Epitech Projet

Ce projet consiste à développer une application web de gestion de tâches pour organiser et suivre le travail en équipe. Durant ces trois semaines notre objectif a été de créer une solution simple fonctionnelle et collaborative tout en ayant une organisation claire.

## 🛠️ Technologies utilisées

- **Backend** : Node.js + Express.js
- **Frontend** : React + Vite
- **Base de données** : MySQL
- **Authentification** : JWT (JSON Web Tokens)
- **Containerisation** : Docker + Docker Compose

---

## 📋 Prérequis

Avant de commencer assurez-vous d'avoir installé :

### Pour le déploiement avec Docker :
- [Docker](https://docs.docker.com/get-docker/) (version 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 1.29+)

### Pour le déploiement avec Node directement :
- [Node.js](https://nodejs.org/) (version 22.x recommandée)
- [MySQL](https://dev.mysql.com/downloads/mysql/) (version 8.x)
- npm (inclus avec Node.js)

---

## 🚀 Méthode 1 : Déploiement avec Docker

Cette méthode est **la plus simple** et garantit que l'application fonctionne de manière identique sur toutes les machines.

### Étape 1 : Cloner le projet

```bash
git clone <url-du-repo>
cd B-WEB-101-MPL-1-1-etodo-1
```

### Étape 2 : Configurer le fichier .env

Le fichier `.env` à la racine du projet contient toute la configuration nécessaire. 
Il n'est pas déjà configuré donc à vous de le faire :

```env
# Configuration Base de Données
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_ROOT_PASSWORD=
DB_HOST=
DB_PORT=

# Configuration Backend
BACKEND_PORT=3000
JWT_SECRET=

# Configuration Frontend
FRONTEND_PORT=5173
VITE_API_URL=http://localhost:3000
```

### Étape 3 : Lancer l'application

```bash
# Démarrer tous les services (database, backend, frontend)
docker-compose up --build
```

**Note** : L'option `--build` reconstruit les images. Pour les démarrages suivants, vous pouvez utiliser simplement :
```bash
docker-compose up
```

**Accès à l'application** :
- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:3000
- **Base de données MySQL** : localhost:3307 (ou 3306 si modifié)

### Commandes Docker utiles

```bash
# Démarrer en arrière-plan
docker-compose up -d

# Arreter les conteneurs
docker-compose stop

# Arreter et supprimer les conteneurs (les données persistent)
docker-compose down

# Arreter et supprimer les conteneurs + les volumes (⚠️ perte de données)
docker-compose down -v

# Voir les logs en temps reel
docker-compose logs -f

# Voir les logs d'un service spécifique
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f database

# Redémarrer un service
docker-compose restart backend

# Voir l'etat des conteneurs
docker-compose ps
```

---

## 🔧 Méthode 2 : Déploiement avec Node.js

Cette méthode nécessite d'installer et configurer manuellement MySQL sur votre machine

### Étape 1 : Installer et configurer MySQL

#### Sur Ubuntu/Debian :
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation
```

#### Sur Windows :
Téléchargez MySQL depuis [le site officiel](https://dev.mysql.com/downloads/mysql/).

### Étape 2 : Créer la base de données et l'utilisateur

```bash
# Se connecter à MySQL en tant que root
sudo mysql -u root -p

# Dans la console MySQL, exécuter :
CREATE DATABASE etodo;
CREATE USER 'etodo_user'@'localhost' IDENTIFIED BY 'portofolio';
GRANT ALL PRIVILEGES ON etodo.* TO 'etodo_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Étape 3 : Initialiser les tables

```bash
# Exécuter le script SQL d'initialisation
mysql -u etodo_user -p etodo < e-todo.sql
# Mot de passe : portofolio
```

### Étape 4 : Installer les dépendances

#### Backend :
```bash
cd backend
npm i
```

#### Frontend :
```bash
cd frontend
npm i
```

### Étape 5 : Configurer le .env

Remplacer le contenu du fichier `.env` est coller la configuration si dessous pour un déploiement en local sans Docker :

```env
BACKEND_PORT=3000
SECRET=portofolio2018

MYSQL_DATABASE=etodo
MYSQL_HOST=localhost
MYSQL_USER=etodo_user
MYSQL_PASSWORD=portofolio
```

**Vérifiez que ces valeurs correspondent à votre configuration MySQL.**

### Étape 6 : Lancer l'application

#### Terminal 1 - Backend :
```bash
node backend/src/index.js
```

Vous devriez voir :
```
server running on port 3000
```

#### Terminal 2 - Frontend :
```bash
cd frontend
npm run dev
```

Vous devriez voir :
```
VITE ready in XXX ms
➜  Local:   http://localhost:5173/
```

### Étape 7 : Accéder à l'application

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:3000
---

## 👥 Auteurs

Projet réalisé dans le cadre de l'exercice **E-TODO_** à Epitech.<br>
Par **Kilian P**, **Mathis M** et **Oscar P** étudiants en première année Bachelor
