# React E-commerce

Note : l'affichage de l'application peut prendre quelques instants en raison du démarrage à froid du serveur en cas d'inactivité (cold start).

[Accéder à la démonstration en ligne](https://react-course-ecommerce-project.onrender.com/)

## Historique du développement

Ce projet s'inscrit dans le cadre du cours React de SuperSimpleDev. Le dépôt `react-course` regroupe trois étapes de mon apprentissage :

- `react-basics` : exercices d'initiation aux fondamentaux de React.
- `chatbot-project` : mise en pratique des composants, des états et des interactions utilisateur à travers une application de chatbot.
- `ecommerce-project` et `ecommerce-backend` : développement d'une application e-commerce reposant sur une architecture client-serveur.

Le présent README porte spécifiquement sur le projet e-commerce, qui constitue l'aboutissement de cet apprentissage.

L'objectif est de transformer des pages HTML/CSS statiques en une application dynamique reposant sur une architecture par composants et communiquant avec un backend via une API REST.

Ce projet permet de mettre en pratique le développement frontend, l'intégration client-serveur, les tests automatisés et le déploiement d'une application full stack.

### Commit initial — Mise en place du projet

**Date :** 20 novembre 2026.

**Modifications apportées :**

- Initialisation du projet React avec Vite.
- Configuration de l'environnement de développement et installation des dépendances avec npm.
- Importation des ressources fournies par le cours dans le dossier `starting-code` :
  - Pages HTML.
  - Feuilles de style CSS.
  - Ressources graphiques.
  - Données de démonstration au format JSON et JavaScript.

**Évolution du projet :**

L'environnement de développement est opérationnel et les ressources nécessaires à la conversion des pages statiques en composants React sont disponibles.

### Deuxième commit — Conversion de la page d'accueil en React

**Date :** 21 novembre 2026.

**Modifications apportées :**

- Création du composant `HomePage`.
- Conversion de la structure HTML de la page d'accueil en JSX.
- Intégration des feuilles de style fournies.
- Organisation des ressources graphiques dans le dossier `public/images`.
- Intégration du composant `HomePage` dans le composant principal `App`.

**Évolution du projet :**

La page d'accueil est désormais intégrée à l'application React. Le projet conserve l'identité graphique fournie par le cours tout en adoptant une structure par composants.

### Troisième commit — Mise en place du routage

**Date :** 21 novembre 2026.

**Modifications apportées :**

- Installation et configuration de React Router.
- Intégration de `BrowserRouter` dans `main.jsx`.
- Centralisation de la définition des routes dans `App`.
- Configuration de la navigation entre les différentes pages de l'application.

**Évolution du projet :**

L'application dispose d'une architecture SPA (Single Page Application) permettant de naviguer entre plusieurs pages sans recharger intégralement le document HTML.

### Quatrième commit — Conversion des pages de commande

**Date :** 21 novembre 2026.

**Modifications apportées :**

- Création du composant `CheckoutPage` pour la consultation du panier et la préparation des commandes.
- Création du composant `OrdersPage` pour la consultation de l'historique des commandes.
- Conversion des structures HTML correspondantes en JSX.
- Intégration des feuilles de style propres à chaque page.
- Intégration des nouveaux composants dans le système de routage.

**Évolution du projet :**

Les trois principales pages de l'application sont désormais intégrées à React. La communication avec le backend et la logique des interactions commerciales restent à implémenter.

### Cinquième commit — Intégration du backend et consommation de l'API REST

**Date :** 1er décembre 2026.

**Modifications apportées :**

- Importation du backend fourni par SuperSimpleDev :
  - Serveur Node.js et Express.
  - API REST.
  - Modèles de données Sequelize.
  - Base de données SQLite.
  - Données initiales des produits, du panier, des commandes et des options de livraison.
- Installation de la bibliothèque Axios.
- Mise en place des requêtes HTTP GET pour récupérer les données depuis le serveur.
- Gestion des données récupérées avec `useState` et `useEffect`.
- Affichage dynamique du catalogue de produits.
- Création du composant commun `Header`.

**Évolution du projet :**

L'application évolue d'une interface reposant sur des ressources statiques vers une architecture client-serveur. Le frontend commence à exploiter les données fournies par l'API REST.

### Sixième commit — Modularisation des composants et intégration des données

**Date :** 2 décembre 2026.

**Modifications apportées :**

- Réorganisation des composants par page et par responsabilité.
- Décomposition de la page d'accueil :
  - `HomePage` : récupération des produits depuis l'API.
  - `ProductsGrid` : génération dynamique du catalogue avec `map()`.

- Décomposition de la page de préparation des commandes :
  - `CheckoutPage` : coordination des données et des composants.
  - `OrderSummary` : affichage du contenu du panier.
  - `DeliveryOptions` : affichage des options de livraison.
  - `PaymentSummary` : affichage du récapitulatif financier.

- Centralisation de l'état du panier dans le composant `App`.
- Transmission des données du panier aux différentes pages via les props.
- Configuration du proxy Vite pour rediriger les requêtes API et les demandes d'images vers le backend en développement.
- Utilisation de chemins relatifs pour les requêtes HTTP.
- Récupération et affichage dynamique de l'historique des commandes dans `OrdersPage`.
- Utilisation des paramètres de requête `expand` pour récupérer les données associées aux ressources demandées.
- Utilisation de Day.js pour le formatage des dates de commande et de livraison.
- Création de la fonction utilitaire `formatMoney()` pour mutualiser le formatage des montants.

**Évolution du projet :**

L'application dispose d'une architecture modulaire distinguant les responsabilités d'affichage, de récupération des données et de coordination des composants.

La centralisation du panier permet de partager un même état entre les différentes pages de l'application.

### Septième commit — Interactions avec l'API REST et tests automatisés

**Date :** 4 décembre 2026.

**Modifications apportées :**

- Finalisation de la décomposition du catalogue avec la création du composant `Product`.
- Gestion locale de la quantité sélectionnée pour chaque produit avec `useState`.
- Implémentation des interactions avec le backend :
  - `GET` : récupération des produits, du panier, des commandes et des récapitulatifs.
  - `POST` : ajout de produits au panier et création de commandes.
  - `PUT` : modification des options de livraison.
  - `DELETE` : suppression de produits du panier.

- Utilisation de la programmation asynchrone avec `async/await`.
- Centralisation de la fonction `loadCart()` dans `App`.
- Transmission de cette fonction aux composants enfants via les props.
- Synchronisation de l'état React avec les données du serveur après les opérations de modification du panier.
- Actualisation du récapitulatif de paiement grâce aux dépendances de `useEffect`.
- Redirection vers l'historique des commandes après validation d'une commande avec `useNavigate()`.

- Configuration de l'environnement de tests automatisés :
  - Vitest.
  - React Testing Library.
  - Jest DOM.
  - JSDOM.

- Implémentation de tests unitaires pour la fonction `formatMoney()`.
- Implémentation de tests de composants pour `HomePage` et `Product`.
- Vérification de l'affichage des produits et de leurs caractéristiques.
- Simulation des interactions utilisateur avec `userEvent`.
- Simulation des requêtes HTTP et des fonctions de rappel avec les mécanismes de mocking de Vitest.
- Vérification des arguments transmis aux requêtes API lors de l'ajout d'un produit au panier.
- Utilisation de `MemoryRouter` pour isoler les composants dépendant du système de routage.

**Évolution du projet :**

Le parcours principal de commande est désormais fonctionnel. L'utilisateur peut consulter le catalogue, sélectionner des quantités, ajouter ou supprimer des produits du panier, choisir ses options de livraison et passer une commande fictive.

Les tests automatisés permettent de vérifier une partie de la logique applicative et du comportement des composants indépendamment du backend.

### Déploiement en production

**Date :** 22 décembre 2026.

**Modifications et opérations réalisées :**

- Génération du build de production du frontend avec Vite.
- Intégration des fichiers compilés dans le dossier `dist` du backend.
- Validation locale du fonctionnement de l'application depuis un unique serveur Express.
- Configuration d'un Web Service sur Render et connexion au dépôt GitHub.
- Configuration du processus de build distant :
  - Installation des dépendances du frontend.
  - Compilation de l'application React.
  - Installation des dépendances du backend.
  - Copie des fichiers compilés dans le backend.

- Configuration de la commande de démarrage du serveur Node.js.
- Utilisation d'un même service d'hébergement pour distribuer le frontend, les images et les données de l'API REST.
- Mise en place et validation du déploiement continu (CD) : chaque push sur la branche `main` déclenche automatiquement un nouveau build et, en cas de réussite, la publication de l'application.
- Vérification du fonctionnement de l'application en production.

**Évolution du projet :**

L'application est désormais accessible publiquement en HTTPS. Le frontend et le backend sont hébergés au sein d'un même service, sans nécessiter de serveur de base de données indépendant.

### Huitième commit — Optimisation du chargement des ressources

**Date :** 22 décembre 2026.

**Modifications apportées :**

- Analyse des performances de chargement des images avec les outils de développement du navigateur.
- Implémentation du lazy loading dans le composant `Product` afin de différer le chargement des images éloignées de la zone visible.
- Validation de l'amélioration des performances après redéploiement.

**Évolution du projet :**

Le chargement initial du catalogue est plus rapide et l'application est accessible en production.

## Architecture du code source

Le projet e-commerce est organisé en deux dossiers principaux :

- `ecommerce-project` : application frontend React.
- `ecommerce-backend` : serveur HTTP, API REST et gestion des données.

### Frontend

Le point d'entrée de l'application est `main.jsx`, qui initialise React et le système de routage.

Le composant `App`, défini dans `app.jsx`, centralise les routes et l'état du panier. Il transmet les données partagées ainsi que la fonction `loadCart()` aux composants concernés.

Le dossier `pages` contient les trois principales pages :

- `HomePage` : récupération et présentation du catalogue via les composants `ProductsGrid` et `Product`.
- `CheckoutPage` : coordination du contenu du panier, des options de livraison et du récapitulatif de paiement.
- `OrdersPage` : récupération et affichage de l'historique des commandes.

Le dossier `components` contient les composants communs, notamment `Header`.

Le dossier `utils` contient les fonctions utilitaires indépendantes des composants React, notamment `formatMoney()`.

Les fichiers `.test.jsx` et `.test.js` contiennent les tests automatisés.

### Backend

Le fichier `server.js` constitue le point d'entrée du serveur Express.

- Le dossier `routes` contient les différents points d'accès de l'API REST.
- Le dossier `models` contient les modèles Sequelize et la configuration de la base de données.
- Le dossier `defaultData` contient les données initiales de démonstration.
- Le dossier `images` contient les ressources graphiques distribuées par le serveur.
- Le dossier `dist`, généré lors du déploiement, contient les fichiers compilés du frontend.

Lorsqu'un utilisateur effectue une action nécessitant une communication avec le serveur, le composant React concerné transmet une requête HTTP à l'API avec Axios. Le backend traite cette requête et interagit avec la base de données si nécessaire. Le frontend récupère ensuite les données actualisées et met à jour son état afin de répercuter les modifications dans l'interface.

## Compétences mobilisées

| Domaine | Compétences |
|---|---|
| Frontend | React, JSX, composants, props, hooks, gestion des états, React Router |
| Intégration client-serveur | API REST, HTTP, Axios, JSON, programmation asynchrone |
| Architecture logicielle | Composition, modularisation, séparation des responsabilités, mutualisation du code |
| Tests automatisés | Vitest, React Testing Library, tests unitaires, tests de composants, mocking |
| Déploiement | Vite, Node.js, Express, Render, Git, GitHub, déploiement continu |

## Crédits

Ce projet a été réalisé en suivant principalement le cours React de [SuperSimpleDev](https://github.com/SuperSimpleDev).

Les pages HTML/CSS initiales, les ressources graphiques, les données de démonstration et le backend ont été fournis par le cours.

Mon travail porte principalement sur la conversion des pages en React, l'architecture des composants, la gestion des états, l'intégration de l'API REST et les tests automatisés, réalisés en suivant la progression pédagogique du cours.

La principale différence avec le cours concerne le déploiement de l'application sur Render plutôt que sur AWS.

Le déploiement sur Render et l'optimisation du chargement des ressources ont été réalisés en complément du cours, avec l'assistance de l'intelligence artificielle.
