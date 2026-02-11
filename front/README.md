🔐 Secure Fullstack User Management

API sécurisée NestJS + MySQL validée par un frontend React

🎯 Objectif du projet

Ce projet a pour objectif de démontrer la conception d’une application fullstack professionnelle, centrée sur :

une API backend sécurisée

une base de données MySQL

une validation fonctionnelle via un frontend

une orchestration complète avec Docker

Il sert de vitrine technique pour démontrer des compétences en backend, sécurité applicative, base de données et intégration frontend.

🧱 Architecture globale
projectsforlink/
├── back/              # API NestJS
├── front/             # Frontend React (Vite)
├── docker-compose.yml # Orchestration complète
└── README.md


Services Docker :

API : NestJS

Database : MySQL 8

phpMyAdmin : visualisation de la base

Frontend : React (Vite)

🛠️ Stack technique
Backend

NestJS

MySQL 8

JWT + Refresh Tokens

RBAC (admin / user)

bcrypt

Swagger (OpenAPI)

Docker

Frontend

React

Vite

Appels API sécurisés

Gestion des tokens

Pages de validation fonctionnelle

🔑 Fonctionnalités backend

Authentification sécurisée (JWT + refresh)

Gestion des utilisateurs

Gestion des rôles (RBAC)

Routes protégées

Hashage des mots de passe

Validation stricte des entrées

Logs applicatifs

Documentation Swagger

🖥️ Frontend (validation fonctionnelle)

Le frontend n’est pas orienté design, mais validation technique :

Page Login

Page Register

Page Users (protégée – admin uniquement)

Affichage clair des erreurs

Vérification du contrôle d’accès

👉 Le frontend prouve que :

l’authentification fonctionne

les tokens sont bien gérés

les règles RBAC sont respectées

🔒 Sécurité

JWT + Refresh Tokens

RBAC (admin / user)

Hashage bcrypt

Protection contre accès non autorisés

Séparation claire des responsabilités

Architecture prête pour audit sécurité

📚 Documentation API

Swagger est disponible à l’adresse :

http://localhost:3000/api

⚙️ Lancer le projet (Docker)
Prérequis

Docker

Docker Compose

Démarrage
docker-compose up --build


Services exposés :

API : http://localhost:3000

Swagger : http://localhost:3000/api

Frontend : http://localhost:5173

phpMyAdmin : http://localhost:8080

🔐 Accès phpMyAdmin

Serveur : db

Utilisateur : root

Mot de passe : root

🌱 Variables d’environnement

Exemple (.env.example) :

DATABASE_URL=mysql://app:app@db:3306/app
JWT_SECRET=changeme
JWT_REFRESH_SECRET=changeme

🧪 Tests
npm run test
npm run test:e2e
npm run test:cov

🚀 Ce que démontre ce projet

Conception d’une API backend sécurisée

Intégration MySQL avec Docker

Gestion de l’authentification moderne

Mise en place de RBAC

Validation fonctionnelle via un frontend

Architecture claire et exploitable en entreprise

👤 Auteur

Ilyesse El Adaoui
Data Engineer