# 🔐 Secure Fullstack User Management

Application fullstack démontrant une **API sécurisée**, une **base MySQL** et une **validation fonctionnelle via un frontend**.

Projet conçu comme **vitrine technique** orientée backend, sécurité applicative et intégration fullstack.

---

## 🎯 Objectif du projet

Ce projet démontre :
- la conception d'une API backend sécurisée
- l'intégration d'une base MySQL nommée `apisecuriser`
- la mise en place d'un RBAC (admin / user)
- la validation fonctionnelle via un frontend
- une orchestration complète avec Docker

---

## 🧱 Architecture

```
projectsforlink/
├── back/               # API NestJS
├── front/              # Frontend React (Vite)
├── init.sql            # Schéma SQL et seed
├── docker-compose.yml  # Orchestration
└── README.md
```

**Services** :
- API NestJS
- MySQL 8
- phpMyAdmin
- Frontend React

---

## 🛠️ Stack technique

### Backend
- **NestJS** - Framework backend modulaire
- **MySQL 8** - Base de données `apisecuriser`
- **TypeORM** - ORM avec synchronisation auto
- **JWT + Refresh Tokens** - Authentification stateless
- **RBAC** - Gestion des rôles et permissions
- **bcrypt** - Hashage sécurisé des mots de passe
- **Swagger** - Documentation API auto-générée

### Frontend
- **React** - Framework UI déclaratif
- **Vite** - Build tool moderne
- **TailwindCSS** - Utility-first CSS
- **React Router** - Gestion des routes
- **Axios** - Client HTTP

### DevOps
- **Docker** - Conteneurisation
- **Docker Compose** - Orchestration multi-services

---

## 🔑 Fonctionnalités backend

✓ Authentification JWT + refresh token  
✓ Gestion des utilisateurs (CRUD)  
✓ Gestion des rôles (RBAC)  
✓ Seed automatique (admin + rôles)  
✓ Logs utilisateurs (`user_activity`)  
✓ Documentation Swagger  
✓ Middlewares de sécurité  
✓ Protection des routes par rôle  

---

## 🖥️ Frontend (validation)

Frontend volontairement simple, orienté **preuve de fonctionnement** :
- ✓ Connexion utilisateur
- ✓ Inscription
- ✓ Liste des utilisateurs (admin uniquement)
- ✓ Gestion des erreurs
- ✓ Vérification des accès protégés

---

## 🔒 Sécurité

- **JWT** : Access token (15min) + Refresh token (7j)
- **RBAC** : Contrôle d'accès strict basé sur les rôles
- **bcrypt** : Hashage des mots de passe
- **Validation** : Middleware de validation des entrées
- **Logging** : Traçabilité complète des actions
- **Architecture** : Prête pour audit sécurité

---

## 🚀 Lancer le projet

### Prérequis
- Docker Desktop
- Docker Compose v2+

### Démarrage
```bash
docker-compose up --build
```

### Accès

- **API** : http://localhost:3000
- **Swagger** : http://localhost:3000/api
- **Frontend** : http://localhost:5173
- **phpMyAdmin** : http://localhost:8080

---

## 🗄️ Base de données

- **Nom** : `apisecuriser`
- **Initialisation** : Automatique via `init.sql`
- **Visualisation** : phpMyAdmin
- **Tables** : users, roles, user_roles, refresh_tokens, user_activity

---

## 🧪 Validation rapide

1. Connexion avec l'utilisateur admin
2. Vérification du token (localStorage)
3. Accès aux routes protégées
4. Accès admin uniquement à la liste utilisateurs
5. Vérification des logs dans la base

---

## 🚀 Ce que démontre ce projet

✅ **Conception d'API sécurisée** - Architecture NestJS modulaire  
✅ **Intégration MySQL** - ORM TypeORM avec relations  
✅ **RBAC complet** - Gestion des rôles et permissions  
✅ **Validation frontend** - Interface React fonctionnelle  
✅ **Docker** - Orchestration complète  
✅ **Best practices** - Code propre, structuré et documenté  

---

## 📚 Documentation

- Swagger accessible sur `/api`
- Code documenté et commenté
- Architecture modulaire claire
- Exemples de requêtes dans la doc Swagger

---

## 👤 Auteur

**Ilyesse El Adaoui**  
Data Engineer | Backend & Secure API Development

[LinkedIn](https://www.linkedin.com/in/ilyesse-el-adaoui) | [GitHub](https://github.com/Ilyesse-soc)

---

## 📝 Licence

UNLICENSED - Projet privé de démonstration technique
