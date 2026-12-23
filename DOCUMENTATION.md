---
# La documentation du portfolio de Benjamin Balayre, lue par son tableau de
# bord (le Hub). Le texte s'écrit ici ; les chiffres entre doubles accolades
# sont remplacés au rendu par la valeur mesurée, et les blocs « hub » par un
# visuel vivant. Les parenthèses (« hub notion … ») viennent du Hub.
# Après un changement qui touche ce que décrit un chapitre, relire le
# chapitre et avancer `relu_le` dans le même commit.
relu_le: 2026-12-23
accroche: >-
  Le site CV de Benjamin Balayre, en français et en anglais : son parcours
  en une frise, ses projets, son engagement associatif.
une_page: [briques, langage_principal, note]
---

# Portfolio Benjamin Balayre

## En bref {#en-bref}

Le portfolio est le site CV de Benjamin Balayre, ingénieur du numérique. Il
raconte son parcours, formation, expériences, projets menés en indépendant
et engagement associatif, et permet de télécharger son CV. Il vit à
l'adresse benjamin.balayre.com, en français et en anglais.

Le site ne vend rien et ne collecte rien. Il a deux lecteurs : la personne
qui veut comprendre le parcours de Benjamin en quelques minutes, recruteur,
client ou partenaire, et les moteurs de recherche et assistants d'IA qui le
résument pour elle. Le projet existe depuis {{age}} ; son code compte
{{lignes_code}} lignes, écrites pour l'essentiel en {{langage_principal}}.

> **En une image.** Le site est un CV qui se déplie : la première page
> donne tout le parcours d'un coup d'œil, et chaque ligne s'ouvre sur son
> détail pour qui veut en savoir plus.

```hub indicateurs
age lignes_code langage_principal commits_30j dernier_push briques
```

## Le problème {#pourquoi}

Un CV papier tient sur une page et ne montre ni les projets, ni les
engagements, ni la façon dont un parcours s'est construit. Un profil de
réseau professionnel montre tout cela, mais dans la forme de la plateforme,
au milieu de celle des autres.

Le portfolio donne au parcours une forme à lui : une frise où formation,
expériences, projets et engagements se lisent côte à côte, dans le temps.
Il reste neutre. Benevolence, son nom de photographe, y a une page qui
présente le studio et la galerie, et renvoie vers leurs deux sites. Le
portfolio ne recopie ni leurs tarifs, ni leurs réalisations, ni leurs
fiches de tirage.

Ce que le site s'interdit :

- recopier ce qui vit ailleurs : un détail recopié finit par contredire sa
  source ;
- un formulaire, un compte ou un script chargé depuis un autre domaine : il
  n'y a rien à saisir, donc rien à défendre ;
- dire deux choses différentes selon la langue ou selon le lecteur, humain
  ou machine.

## L'utilisation {#parcours}

Le parcours d'un visiteur, du lien reçu au CV téléchargé :

```hub parcours
Arriver : Par le lien d'un CV, un réseau professionnel, un moteur de recherche ou un assistant d'IA qui cite le site.
Voir le parcours d'un coup d'œil : La frise de l'accueil pose quatre voies côte à côte : formation, expérience, projets et vie associative. Un repère marque le jour même.
Lire le détail : Deux onglets, Expérience puis Formation, racontent chaque étape ; une page Projets détaille les projets menés en indépendant, chacun avec sa description, ses outils et son lien.
Découvrir Benevolence : Une page présente son nom de photographe et ses deux activités, le studio et la galerie, puis ouvre la porte de chacun de leurs sites.
Découvrir l'engagement : Une page raconte les trois engagements associatifs de ses études, mandat par mandat.
Garder une trace : Le CV se télécharge en français ou en anglais depuis l'en-tête, et un lien mail dans le pied de page ouvre un message. Les mentions légales sont liées au même endroit.
```

## L'architecture {#briques}

Le site est petit, et c'est voulu. Chaque page est fabriquée à l'avance, au
moment de la publication, à partir de fichiers rangés dans le dépôt. Il n'y
a ni base de données, ni serveur qui calcule pendant la visite, ni
formulaire.

Le schéma ci-dessous montre les {{briques}} pièces du système. Celles du
cadre sont hébergées par Vercel.

```hub architecture
```

Chaque pièce, en une phrase :

```hub briques
```

```hub notion local-ou-heberge
```

Le code lui-même se répartit ainsi, mesuré dans le dossier du projet à
chaque ouverture de cette page :

```hub code
```

> **En une image.** Les pages sont des feuillets déjà imprimés, dans les
> deux langues, rangés dans un présentoir : on les tend au visiteur sans
> rien fabriquer.

## Le fonctionnement {#fonctionnement}

Une visite traverse toutes les pièces du système. Chaque étape montre en
gros plan les seules pièces qu'elle met en jeu.

```hub trajet Une page, du nom de domaine à l'écran
contenu, site : Avant toute visite, à chaque publication, le parcours rangé dans les fichiers de données et les textes des deux langues sont assemblés en pages, une par langue. C'est le seul moment où quelque chose se calcule.
visiteur, cf : Le visiteur tape benjamin.balayre.com ou suit un lien. Le carnet d'adresses du domaine, tenu chez Cloudflare, l'envoie vers Vercel et impose une connexion sécurisée.
cf, site : Vercel sert la page déjà prête, en français à la racine, en anglais sous /en. Les images partent dans le format le plus léger que le navigateur accepte.
site, visiteur : La page arrive avec ses règles de sécurité : elle n'exécute que des scripts servis par son propre domaine, et refuse d'être affichée à l'intérieur d'un autre site.
```

> **En une image.** Le domaine est l'adresse sur l'enveloppe, Cloudflare le
> facteur qui sait où elle mène, et Vercel la boîte où les pages attendent,
> déjà imprimées.

## Les données {#donnees}

Le site ne garde aucune donnée de visiteur. Ce qu'il affiche vit dans des
fichiers du dépôt, rangés en deux couches :

- **la structure** : chaque formation, expérience, projet et engagement,
  avec ses dates de début et de fin, sa nature et son logo ;
- **les textes**, dans deux fichiers de traduction côte à côte, un par
  langue : le titre, la période et la description de chaque étape ;
- **le CV**, en deux fichiers PDF, un par langue ;
- **les images**, enregistrées dans des formats légers.

La frise, les onglets et la page associative lisent tous les mêmes
fichiers. Une étape s'ajoute donc en un seul endroit, et paraît partout à
la fois.

```hub notion source-de-verite
```

Une activité qui se poursuit n'a pas de date de fin : sa barre s'arrête
d'elle-même un peu après le jour J. La frise se recale ainsi seule sur la
date du jour, sans qu'il faille retoucher les données.

## L'hébergement {#infrastructure}

Le site est hébergé par Vercel, sur son offre gratuite. Chaque modification
validée sur la branche principale est construite et mise en ligne
automatiquement. Le domaine balayre.com est tenu chez Cloudflare, qui
impose la connexion sécurisée avant même d'atteindre Vercel.

```hub notion versionnement
```

La sécurité tient en peu de choses, parce qu'il y a peu à défendre :

- des en-têtes stricts, qui interdisent à une page de charger un script,
  une police ou une image venus d'ailleurs ;
- aucune image distante autorisée, pour que personne ne puisse faire
  servir ses propres images par ce domaine ;
- la police d'écriture hébergée avec le site, si bien que la publication ne
  dépend d'aucun service extérieur.

Cloudflare ajoute de lui-même deux scripts aux pages, que le dépôt ne
contient pas. Le premier protège l'adresse mail du pied de page : elle part
masquée, hors de portée des robots qui collectent les adresses, et le
script la rétablit dans le navigateur du visiteur. Le second est un pont
pour les agents d'IA (WebMCP), prévu pour qu'un assistant puisse interroger
le site depuis la page. Tous deux sont servis depuis le domaine du site, si
bien que les règles de sécurité les laissent passer. Ce sont des réglages
du compte Cloudflare, que Benjamin garde en connaissance de cause : ils se
retirent dans son tableau de bord, pas dans le code.

```hub couts
```

## Les choix techniques {#choix}

Quelques décisions ont façonné le site plus que les autres.

1. **Des pages fabriquées à l'avance.** Pas de base de données, pas de
   serveur à surveiller : le site est rapide, et presque rien ne peut
   tomber.
2. **La structure d'un côté, le texte de l'autre.** Les fichiers de données
   ne portent que les dates et la nature de chaque étape ; tout ce qui se
   lit vient des fichiers de traduction. Une langue ne peut pas oublier une
   étape que l'autre affiche.
3. **Une seule source pour chaque fait.** Les mandats associatifs de la
   frise et ceux de la page associative ont un jour divergé, parce que l'une
   les recopiait. Les deux lisent maintenant le même fichier.
4. **Un site neutre.** La photo et la vidéo, les tirages : chacun a son site.
   Le portfolio présente la marque en une page et y renvoie pour tout le
   reste.
5. **Une seule règle pour toutes les adresses.** L'adresse officielle de
   chaque page et ses versions dans l'autre langue sortent de la même
   fonction : elles ne peuvent plus se contredire. Le plan du site, tenu à
   la main, reprend ces adresses au caractère près.
6. **Écrit aussi pour les machines.** Un résumé du site au format que lisent
   les assistants d'IA, une fiche d'identité structurée pour les moteurs, et
   des titres écrits une seule fois, pour qu'un robot qui ne lance pas les
   scripts lise le même texte qu'un visiteur.
7. **Une direction artistique tenue par des briques communes.** Trois
   surfaces et une couleur par voie de la frise ; chaque section et chaque
   bouton passe par le même composant, ce qui empêche le site de dériver
   d'une page à l'autre.

## Les indicateurs {#sante}

Ces chiffres ne sont pas écrits : ils sont mesurés à chaque ouverture de la
page, et changent avec le projet.

```hub indicateurs
commits_7j commits_30j heures_30j dernier_push pr_ouvertes note
```

L'activité des trente derniers jours :

```hub activite
```

Les notes de qualité, calculées sur ce qui a été mesuré, et sur rien
d'autre :

```hub notes
```

## Les perspectives {#suite}

Le site est complet, et il est maintenu plutôt que construit. Ce qui reste
à faire tient à la façon de montrer le parcours, pas à la technique.

```hub perspectives
Un parcours qui se lit plus vite : Une frise et des compétences repensées, pour qu'un lecteur voie en quelques secondes ce que Benjamin sait faire, et pas seulement où il est passé.
Un site qui reste vrai : Le parcours, le CV et le résumé pour les assistants d'IA avancent ensemble, à chaque étape nouvelle.
Une seule identité en ligne : Le portfolio, le site de prestations et la boutique se citent les uns les autres, pour que les moteurs les rattachent à la même personne.
```

## Glossaire {#glossaire}

- **Portfolio** : Un site qui présente le parcours et les travaux d'une personne.
- **Frise** : La vue de l'accueil où formation, expérience, projets et engagements s'alignent sur un même axe du temps.
- **Voie** : Une ligne de la frise, réservée à une famille d'étapes.
- **Page fabriquée à l'avance** : Une page calculée une fois à la publication, puis servie telle quelle à chaque visiteur.
- **Fichier de traduction** : Le fichier qui porte tous les textes du site dans une langue.
- **Nom de domaine** : L'adresse du site, benjamin.balayre.com, que le carnet d'adresses traduit en serveur.
- **En-têtes de sécurité** : Des consignes envoyées avec chaque page, qui disent au navigateur ce qu'elle a le droit de charger.
- **Adresse officielle** : L'adresse qu'une page déclare comme la sienne, pour que les moteurs ne la comptent pas deux fois.
- **Fiche d'identité structurée** : Une description de la personne et du site, écrite pour les moteurs plutôt que pour les lecteurs.
- **Référencement** : Ce qui fait qu'une page apparaît dans les résultats d'un moteur de recherche ou d'un assistant d'IA.
