# Portfolio – Cedric CHEN

Portfolio personnel développé dans le cadre de ma Licence 2 d'Informatique (parcours DANT) à **Sorbonne Université**. Il présente mon parcours, mes compétences techniques, mes projets universitaires ainsi qu'un formulaire de contact fonctionnel.

🔗 **Démo en ligne :** [Voir mon portfolio sur GitHub Pages](https://sheikod07.github.io/Portfolio-responsive/)

## Aperçu des sections
* **Accueil :** présentation rapide, parcours et téléchargement direct du CV.
* **Projets :** cartes interactives ouvrant des modals détaillés (Robot suiveur de ligne en Python, Site Web Responsive Sorbonne) avec liens vers le code source et les démos.
* **Compétences :** barres de progression réparties en trois catégories (Langages & Web, Algorithmique & Données, Outils & Environnements).
* **À Propos :** présentation, formations, expériences et passions sous forme d'accordéon.
* **Me Contacter :** formulaire relié à **Formspree** avec envoi asynchrone en JavaScript (`fetch`) sans rechargement de page, et liens vers LinkedIn / GitHub.

## Fonctionnalités
* **Design 100 % responsive** (mobile, tablette, ordinateur) grâce à la grille Bootstrap 5.
* **Mode clair / sombre** intégré via un bouton switch (`data-bs-theme`).
* **Envoi de formulaire sans redirection** via JavaScript (`fetch` + Formspree).
* **Composants interactifs :** barre de navigation fixe, accordéons, modals et téléchargement du CV.

## Technologies utilisées
* HTML5
* CSS3
* Bootstrap 5.3 & Bootstrap Icons
* JavaScript (Fetch API)
* Devicon (icônes techniques)
* Formspree (gestion du formulaire de contact)
* GitHub Pages (hébergement)

## Structure du projet
```text
├── index.html
├── styles/
│   └── style.css
├── scripts/
│   └── script.js
├── images/
│   ├── photo.jpg
│   ├── projet-robot.png
│   └── ...
└── fichier_pdf/
    ├── CV_CHEN_CEDRIC.pdf
    └── Compte_rendu_Projet_Robot_suiveur_de_ligne.pdf
