# Blog API - INF222 TAF1

API REST pour la gestion d'articles de blog developpee dans le cadre du cours INF222.

**Auteur** : TCHOFFO Roussel Nathan
**Matricule** : 24F2713   
**Date** :23 Mars 2026

---

## Technologies utilisees

- **Runtime** : Node.js v24
- **Framework** : Express.js
- **Base de donnees** : SQLite (via sql.js)
- **Documentation** : Swagger UI

---

## Installation

### Prerequis
- Node.js installe (version 24.14.0)
- Git installe

### Etapes
```bash
# 1. Cloner le depot
git clone https://github.com/TCHOFFO-ROUSSEL-NATHAN/blog-api.git

# 2. Aller dans le dossier
cd blog-api

# 3. Installer les dependances
npm install

# 4. Demarrer le serveur
node app.js
```

Le serveur demarre sur **http://localhost:3000**  
La documentation Swagger est sur **http://localhost:3000/api-docs**

---

## Endpoints de l'API

| Methode | Endpoint | Description |
|---------|----------|-------------|
| `POST` | `/api/articles` | Creer un article |
| `GET` | `/api/articles` | Lister tous les articles |
| `GET` | `/api/articles?categorie=Tech` | Filtrer par categorie |
| `GET` | `/api/articles?auteur=Jean` | Filtrer par auteur |
| `GET` | `/api/articles/:id` | Recuperer un article par ID |
| `PUT` | `/api/articles/:id` | Modifier un article |
| `DELETE` | `/api/articles/:id` | Supprimer un article |
| `GET` | `/api/articles/search?query=mot` | Rechercher par mot-cle |

---

## Exemples d'utilisation

### Creer un article
```http
POST /api/articles
Content-Type: application/json

{
  "titre": "Introduction a Node.js",
  "contenu": "Node.js est un environnement d'execution JavaScript cote serveur...",
  "auteur": "Tchoffo Roussel Nathan",
  "date": "2026-03-23",
  "categorie": "Tech",
  "tags": ["nodejs", "TAF1", "backend"]
}
```

**Reponse (201)** :
```json
{
  "message": "Article cree avec succes",
  "article": {
    "id": 1,
    "titre": "Introduction a Node.js",
    "auteur": "Tchoffo Roussel Nathan",
    ...
  }
}
```

### Recuperer tous les articles
```http
GET /api/articles
```

### Rechercher un article
```http
GET /api/articles/search?query=nodejs
```

---

##  Codes HTTP utilises

| Code | Signification | Quand ? |
|------|--------------|---------|
| `200` | OK | Requete reussie |
| `201` | Created | Article créé avec succès |
| `400` | Bad Request | Champ obligatoire manquant |
| `404` | Not Found | Article introuvable |
| `500` | Internal Server Error | Erreur serveur |

---

##  Structure du projet
```
blog-api/
├── app.js                          # Point d'entrée
├── README.md                       # Documentation
├── package.json                    # Dépendances
└── src/
    ├── config/
    │   └── database.js             # Connexion SQLite
    ├── models/
    │   └── article.js              # Opérations BDD
    ├── controllers/
    │   └── articleController.js    # Logique métier
    └── routes/
        └── articleRoutes.js        # Définition des routes
```

---

##  Documentation Swagger

Apres avoir demarre le serveur, accede a :  
**http://localhost:3000/api-docs**
```
