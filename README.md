- Memory Card Game

Un mini-jeu React où le joueur doit cliquer sur des cartes qu’il n’a jamais sélectionnées auparavant.
Les images des cartes sont récupérées dynamiquement via une API externe.

- Fonctionnement du jeu

Le jeu affiche un ensemble de cartes, chacune avec une image obtenue depuis une API.

Le joueur doit cliquer sur une carte qu’il n’a encore jamais vue / sélectionnée durant la partie.

À chaque clic correct :

Le score augmente

Les cartes sont mélangées

Si le joueur clique sur une carte déjà sélectionnée :

La partie se termine

Le score est réinitialisé

Le jeu affiche également :

Le score actuel

Le meilleur score (record)

- Fonctionnalités

Récupération d’images via une API (images différentes à chaque partie)

Mélange dynamique des cartes après chaque clic

Système de score + meilleur score

Gestion de l’état avec React

Interface simple et responsive

- Technologies utilisées

React (Hooks, composants fonctionnels)

Fetch API (appel d’API pour les images)

CSS (mise en page et animations)

- Objectifs pédagogiques

Ce projet m’a permis de pratiquer :

La gestion d’état avec useState et useEffect

Le traitement de données venant d’une API

Le mélange d’un tableau (shuffle)

La logique de jeu et le suivi des scores

La structuration d’une application React

📄 À propos

Ce projet a été réalisé à des fins d’apprentissage, notamment pour renforcer mes compétences en React, la manipulation d’API et la création de petits jeux interactifs.