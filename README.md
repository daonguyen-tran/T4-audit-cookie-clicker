# T4 : Documents Administratifs Clicker

- Nom du groupe : 「 CHINTOK HENSHIN 」
- Membres du groupe : Michel BUI, Arno PAUMIER, Daonguyen TRAN, Yang VALLEE
- Liens vers les évaluations T4 :
  - [evaluation-Bilal_Ahadra.md](/evaluations/evaluation-Bilal_Ahadra.md)
  - [evaluation-Ivanoe_Megnin-Preiss.md](/evaluations/evaluation-Ivanoe_Megnin-Preiss.md)
  - [evaluation-Martin_Caubert.md](/evaluations/evaluation-Martin_Caubert.md)
  - [evaluation-Matteo_Stroher.md](/evaluations/evaluation-Matteo_Stroher.md)
  - [evaluation-Mohamed_El_Ouahabi.md](/evaluations/evaluation-Mohamed_El_Ouahabi.md)
  - [evaluation-Raphael_Roche.md](/evaluations/evaluation-Raphael_Roche.md)
  - [evaluation-Valentin_Jaeckel.md](/evaluations/evaluation-Valentin_Jaeckel.md)

## Présentation du projet

Documents Administratifs Clicker (DAC) est un jeu incrémetal où vous incarnez un chef de service responsable de la production de documents administratifs, mais des dysfonctionnements apparaîtront sur votre chemin.

### Captures d'écran

|           Début du jeu            |           Milieu de jeu            |           Fin du jeu            |
| :-------------------------------: | :--------------------------------: | :-----------------------------: |
| ![debut du jeu](images/debut.png) | ![debut du jeu](images/milieu.png) | ![debut du jeu](images/fin.png) |

### Procédures d'installation et d'exécution

Les commandes sont faites pour linux.

1. Cloner le dépôt git : `git clone git@git.unistra.fr:met25-t4-a/t-4-chintok-henshin.git`
1. Aller dans le répertoire project_code : `cd project_code`
1. Vérifier que vous possédez node.js et npm `node -v` ; `npm -v` la version installée sur votre système doit s'afficher
1. Si ce n'est pas le cas suivez les instructions de ce [site](https://nodejs.org/fr/download/)
1. Installer les dépendances : `npm install`
1. Lancer l'application : `npm run dev`
1. Aller dans un navigateur web et rentrer l'url : `http://localhost:5173/`
1. Vous pouvez maintenant tester notre prototype

### Objectifs pédagogiques

- Comprendre que le développement d'un processus engendre naturellement des dysfonctionnements.
- Découvrir quel est le rôle de l'auditeur au sein d'un processus.

#### Objectifs pédagogiques avancés

L'objectif de notre serious game est de se mettre dans la peau d'un audité.

Il est à destination de ceux qui se feront audité afin qu'ils comprennent l'importance de dire la vérité à l'auditeur qui devra faire un rapport permettant l'amélioration du processus.

Un autre objectif est de faire découvrir au joueur la complexité de choisir entre productivité et stabilité.

A travers différentes améliorations du jeu il sera possible de faire comprendre au joueur que les choix de stratégie du chef de service ont un réel impacte sur la vie de son personnel.

#### Références

- https://www.unistra.fr/service-audit-interne
- https://github.com/coderdojoindy/cookie-clicker
- Notes prises lors de la présentation du métier.

### Description des fonctionnalités

#### Simulation

Le joueur est un chef de service qui doit produire des documents administratifs.

##### Echelle de temps

Quelques secondes de jeu correspondent à un mois dans la réalité.
Cette écart s'explique par la lenteur des démarches dans la réalite et la rapiditié d'action d'un clicker.

##### Boucle de gameplay

Bienvenue dans notre clicker. Le concept du jeu est très basique, il suffit de cliquer pour gagner des ressources. Ici les ressources sont symbolisés par des documents administratifs (et oui on est dans un service RH qui en produit en continu, fiches de paye, contrats d'embauche, rupture de contrat, arrêtés de mutations, attestations de présence aux formation des personnels...) qui vont permettre de gagner de l'argent à chaque fois qu'on en a créer x nouveaux.

Avec cet argent on peut acheter des améliorations qui permettront de produire plus de ressources pour acheter plus d'amélioration pour produire plus de ressources pour acheter plus d'amélioration pour produire des dysfonctionnements. Attends ? quoi ? comment ça des dysfonctionnements ?

Et oui dans notre jeu un paramètre inhabituel intervient, le joueur devra en parallèle de la gestion de son processus de création, le clicker, gérer les dysfonctionnements qui apparaîtront avec les améliorations. Plus il a d'améliorations plus il aura de dysfonctionnements. Pour régler ces dysfonctionnements il faudra attendre qu'un auditeur interne se présente à nous. Il est possible de lui dire la vérité, il pourra alors nous aider à régler les dysfonctionnements mais cela arrêtera la production. Pour maintenir la production il est possible de lui mentir et de cacher les dysfonctionnements.

Le joueur devra choisir entre produire quoiqu'il en coûte ou produire moins mais sans dysfonctionnement.

#### Interface

L'interface utilisé dans le prototype est une proposition, libre à vous de la respecter ou non.

L'interface est composé de 4 parties :

- A gauche la zone clicker : elle correspond à la zone où le joueur

  - génère ses documents administratifs,
  - voit le nombre qu'il en a déjà produit,
  - l'argent qu'il possède,
  - et sa vitesse de production.

- A droite la zone amélioration : elle correspond à la zone où le joueur

  - voit les améliorations qui lui sont proposées,
  - achète les améliorations qu'il veut.

- En haut la zone indicateur : cette zone affiche

  - La production en cours du processus
  - Le taux de dysfonctionnement de son processus

- Au milieu la zone bureau : elle permet au joueur de
  - voir les améliorations qu'il a acheté,
  - voir quand un dysfonctionnement se crée,
  - parler avec un auditeur interne sur l'état de son processus,
  - voir quand un dysfonctionneemnt est reglé.

#### Actions du joueur

- Le joueur peut cliquer sur le document administratif pour générer des documents administratifs.
- Le joueur peut regarder le contenu d'une amélioration.
- Le joueur peut acheter une amélioration pour créer des documents administratifs à sa place ou pour créer plus de documents administratifs en même temps.
- Quand un auditeur interne se présente au service le joueur peut lui dire la vérité ou mentir.

#### Objectifs

Le joueur devra trouver un compromis entre améliorer sa production et gérer les dysfonctionnemnts que les améliorations ont généré.

Il devra décider de la pertinence de faire part des dysfonctionnements à l'auditeur interne.

### Contraintes de développement

Aucune contrainte de développement n'est imposé.

Le prototype a été fait à l'aide de React, TypeScript et Tailwind.

### Fonctionnalités et scénarios avancés

- Imaginer des améliorations d'améliorations
- Refuser systématiquement de parler à l'auditeur interne des dysfonctionnements peut aboutir, par exemple, à un membre de notre service qui décide d'en parler, l'auditeur interne sera alors plus poussif.
- Ajouter d'autres types de dysfonctionnements
- Ajouter d'autres manières de régler les dysfonctionnements
- Une jauge de résistance au dysfonctionnements
- Ajouter des personnels à gérer, une amélioration peut-être embaucher du personnel et nos choix vis à vis de l'auditeur auront des conséquences sur la vie de ces personnes
- Ajouter une amélioration qui améliore automatiquement d'autres améliorations, mais risque d'erreurs donc de dysfonctionnements mais gain en productivité

#### Equilibrage

Ce point est particulièrement complexe à réaliser, il faudrait réussir à trouver un équilibre entre les deux stratégies qui sont offertes au joueur : produire quoi qu'il en coûte (beaucoup de production mais beaucoup de dysfonctionnements) et produire de manière raisonné (pas de dysfonctionnements mais moins de production ). Les deux stratégies devraient permettre au joueur d'atteindre le même score après x temps passé sur le jeu.

#### Actions futures du joueur

- Le joueur pourra demander un audit pour vérifier le bon fonctionnement de son processus.
- Le joueur pourra réaliser un changement de service, il commencera alors la production d'autres choses à partir de zéro (système d'ascension dans un clicker plus classique) tout en conservant quelques bonus qu'il conviendra de déterminer

## Glossaire

Processus : un processus est un enchaînement d’activités complémentaires et indépendantes ayant une finalité commune, ici cela se résume à cliquer. Les améliorations que le joueur achète correspondent aux activités.

Dysfonctionnement : un dysfonctionnement est un état dans lequel se trouve une activité qui ne produit plus correctement et risque de porter préjudice sur le long terme.

Auditeur interne : un auditeur est une personne qui a pour objectif de vérifier en toute neutralité le bon fonctionnement d'un processus puis de rédiger un rapport contenant. Interne car il est choisi et payé par l'entité (entreprise privée ou administration publique) qu'il doit auditer. Un enjeu crucial d'un auditeur interne est donc son indépendance vis à vis de son employeur.

Audité : un audité est une personne qui a un entretien avec l'auditeur afin que ce dernier puisse mieux comprendre l'état actuel du processus.

Clicker : un clicker est une forme de jeu incrémental consistant en l'action simple de cliquer pour produire une ressource qui nous permettra d'acheter des améliorations pour produire plus et ainsi de suite sans réel finalité autre que le plaisir de voir des gros chiffres.
