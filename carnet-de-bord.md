# Carnet de bord — TPE Cryptographie

**Classe de TS3, année scolaire 2003-2004**
**Élèves** : Nicolas, Mickaël, Nicolas, Mathias
**Professeurs référents** : Mme Malric (mathématiques), M. Meunier (informatique)
**Thème** : Formes et structures

**Problématique retenue** : « Comment fonctionne la cryptographie moderne, et à quoi sert-elle ? »

> Transcription du cahier de bord (27 pages photographiées ; la page `PICT0014.JPG` est
> manquante). Version texte intégral, sans images — les photos et les transcriptions page par
> page restent dans les dossiers `photos_organisees/` et `transcription/` du projet original
> « Carnet de bord », non inclus dans ce site.

## Sommaire

- [19/09/2003 — Séance 1 : choix du sujet](#19092003--séance-1--choix-du-sujet)
- [26/09/2003 — Séance 2 : la cryptographie retenue](#26092003--séance-2--la-cryptographie-retenue)
- [03/10/2003 — Séance 3 : constitution du groupe](#03102003--séance-3--constitution-du-groupe)
- [07/10/2003 — Première idée de problématique](#07102003--première-idée-de-problématique)
- [10/10/2003 — Séance 4 : RSA, PGP et plan du TPE](#10102003--séance-4--rsa-pgp-et-plan-du-tpe)
- [11/10 et 15/10/2003 — PGP et congruence ed ≡ 1 [z]](#11102003-et-15102003--pgp-et-congruence-ed--1-z)
- [17/10/2003 — Séance 5 : preuve de l'unicité de d](#17102003--séance-5--preuve-de-lunicité-de-d)
- [20/10/2003 — Programme TI-BASIC des clefs RSA](#20102003--programme-ti-basic-des-clefs-rsa)
- [03/11/2003 — Les nombres premiers et l'architecture du programme](#03112003--les-nombres-premiers-et-larchitecture-du-programme)
- [05/11/2003 — CD-ROM, site internet et recherches](#05112003--cd-rom-site-internet-et-recherches)
- [07/11/2003 — Séance 6 : Euclide, Gauss, exposant en base 2](#07112003--séance-6--euclide-gauss-exposant-en-base-2)
- [14/11–17/11/2003 — Séance 7 : la méthode de la base 2 fonctionne](#14112003--17112003--séance-7--la-méthode-de-la-base-2-fonctionne)
- [18/11–20/11/2003 — Corrections et limite des 13 chiffres](#18112003--20112003--corrections-et-limite-des-13-chiffres)
- [24/11/2003 — Séance 8 : Visual Basic et Maple](#24112003--séance-8--visual-basic-et-maple)
- [26/11 et 28/11/2003 — Débat sur la problématique, séance 9](#26112003-et-28112003--débat-sur-la-problématique-séance-9)
- [01/12 et 02/12/2003 — Théorème d'Euler, architecture du site](#01122003-et-02122003--théorème-deuler-architecture-du-site)
- [05/12/2003 — Réunion 10 : Blackbox](#05122003--réunion-10--blackbox)
- [10/12/2003 — Réunion chez Mathias : partage du travail](#10122003--réunion-chez-mathias--partage-du-travail)
- [11/12–14/12/2003 — Le site en ligne, Blackbox, test de Lucas](#11122003--14122003--le-site-en-ligne-blackbox-test-de-lucas)
- [15/12 et 17/12/2003 — Design, historique, grille de Vigenère](#15122003-et-17122003--design-historique-grille-de-vigenère)
- [19/12 et 31/12/2003 — Liste « à faire », site terminé](#19122003-et-31122003--liste--à-faire--site-terminé)
- [02/01/2004 — Nombres premiers indispensables au RSA](#02012004--nombres-premiers-indispensables-au-rsa)
- [03/01/2004 — « Ça y est ! Le programme marche ! »](#03012004---ça-y-est--le-programme-marche--)
- [Janvier 2004 — Programmation, historique, entropie](#janvier-2004--programmation-historique-entropie)

---

## 19/09/2003 — Séance 1 : choix du sujet


- Sélection de plusieurs sujets envisageables par élimination.
- Recherche de documentation sur internet pour différents sujets.
- Idée du sujet : la **cryptographie**, en rapport avec un concours de hacking sur le site `http://sicf.pages.at/hackits/` réalisé peu de temps avant.
- Récupération de Mathias pendant la semaine.

## 26/09/2003 — Séance 2 : la cryptographie retenue


- Mise au point avec les professeurs des différentes possibilités offertes par chaque sujet.
- Hésitation entre les **mouvements browniens** et la **cryptographie** ; recherche de documentation sur les deux.
- **Choix du sujet : la cryptographie**, dans le thème « Formes et structures ».

## 03/10/2003 — Séance 3 : constitution du groupe


- Création du groupe selon l'intérêt de chacun pour le sujet ; discussion du sujet.
- Recherche de documentation sur la cryptographie : de nombreux sites intéressants trouvés, toutes les informations sont à portée de main, mais la problématique n'est pas encore choisie.

## 07/10/2003 — Première idée de problématique


> Quel intérêt présente la cryptographie moderne dans nos sociétés ?

Analyse des techniques de chiffrement modernes.

## 10/10/2003 — Séance 4 : RSA, PGP et plan du TPE


- Discussion entre élèves sur les cryptages **RSA** et **DH/DSS**, pour l'utilisation de **PGP**.
- Idée de problématique : *qu'est-ce que la cryptographie a apporté aux mathématiques, et à notre société ?* Bref historique et analyse d'une technique de chiffrement : le RSA.
- Prévision de la mise au point d'un **logiciel en Visual Basic** comme produit final, peut-être accompagné d'un **site en HTML**.

**Plan envisagé** :

1. Intro : problématique (bref historique) → lien avec maths et informatique
2. Principe d'un cryptage à clef publique
3. Exemple du RSA : principe et logiciel
4. Intérêt (nombres premiers, cartes bancaires, …)
5. Conclusion : ouverture sur le cryptage quantique

## 11/10/2003 et 15/10/2003 — PGP et congruence ed ≡ 1 [z]


- Lectures sur le sujet ; mise en commun des informations trouvées.
- Installation du logiciel gratuit **PGP** (« Pretty Good Privacy ») chez Mickaël et Nicolas, en vue de comprendre son fonctionnement.
- Recherches sur la congruence (pas encore vue en cours) : recherche de `d` tel que **`ed ≡ 1 [z]`**, avec `e` et `z` premiers entre eux.

## 17/10/2003 — Séance 5 : preuve de l'unicité de d


- En l'absence de Mathias (bac blanc de philo).
- Preuve de l'existence et de l'unicité de `d` ; on peut le retrouver par l'**algorithme d'Euclide** (puis en le remontant).
- Il reste à vérifier que `D(C(m)) = m`, avec chiffrement `x → x^e ≡ C(x) [n]` et déchiffrement `c → c^d ≡ D(c) [n]` (`0 ≤ C(m) < n`, `0 ≤ D(c) < n`).

## 20/10/2003 — Programme TI-BASIC des clefs RSA


- 18/10 : premier début d'une présentation avec Flash.
- Après de nombreuses tentatives, nous avons réussi à programmer en **TI-BASIC** un programme donnant `n`, `z`, `e` et `d` à partir de deux nombres premiers `p` et `q` :
  - `z = (p−1)(q−1)`, `n = p·q`, `PGCD(n ; e) = 1`, `ed ≡ 1 [z]`.

## 03/11/2003 — Les nombres premiers et l'architecture du programme


- 23/10 : amélioration de la présentation flash.
- Mathias a remarqué un fait troublant : un fichier contenant les nombres premiers jusqu'à 1 000 est environ 10 fois moins gros que jusqu'à 10 000, lui-même 10 fois moins gros que jusqu'à 100 000, et ce jusqu'à au moins 100 000 000 (facteur 10, ou 9,2–9,3).
- Après le cours de spécialité maths, discussion au foyer du lycée sur l'**architecture du programme**.

## 05/11/2003 — CD-ROM, site internet et recherches


- Nous rendrons un **CD-ROM** (site en flash + programme) et un **site sur internet** en HTML et flash, au choix du visiteur.
- Mise en commun pendant les vacances : recherche sur le **cryptage quantique**, programmation d'un algorithme de calcul en **précision infinie en VB**, recherche d'exemples d'algorithmes de cryptage sur internet.

## 07/11/2003 — Séance 6 : Euclide, Gauss, exposant en base 2


- Méthodes de calcul dans N grâce au **théorème d'Euclide** et de **Gauss**, et calcul de `e` dans `2^d ≡ e [n]` sans élever `x` à la puissance `d`.
- Dans la semaine : début de la programmation d'un algorithme de reste dans une division euclidienne — Nicolas par des soustractions, Mickaël par une division.

> **Page manquante** : `PICT0014.JPG` n'existe pas dans le dossier (entre le 07/11 et le 14/11/2003).

## 14/11/2003 – 17/11/2003 — Séance 7 : la méthode de la base 2 fonctionne


- 14/11, séance 7 : les deux programmes ne marchent pas avec certaines puissances (la calculatrice faisait des approximations). **M. Meunier** explique une méthode avec **conversion de l'exposant en base 2** ; Mickaël et Nicolas adaptent leur algorithme. Mickaël programme aussitôt.
- 16/11 : Nicolas crée un programme de **conversion en base 2**, l'adapte à son algorithme et envoie la source à M. Meunier par courriel.
- 17/11 : suivant les conseils de M. Meunier, Nicolas améliore son programme.

## 18/11/2003 – 20/11/2003 — Corrections et limite des 13 chiffres


- 18/11 : Mickaël et Nicolas corrigent le programme.
- 19/11 : Mathias a fini son algorithme de **calcul en précision infinie** et en améliore la vitesse (seule l'élévation à la puissance reste lente).
- 20/11 : la calculatrice n'accepte que des nombres de **moins de 13 chiffres** — ce ne sera plus un problème sur PC.

## 24/11/2003 — Séance 8 : Visual Basic et Maple


- Rapide discussion avec les profs sur l'avancement ; le groupe se sent un peu désorienté. Mathias nous prête **Visual Basic 6** et Eagle.
- Nicolas n'arrive ni à programmer en VB ni à faire fonctionner Maple : il sera plus utile sur le **site internet**. Mickaël essaiera aussi en VB.
- Dans la semaine : M. Meunier nous envoie divers documents, que nous lisons attentivement.

## 26/11/2003 et 28/11/2003 — Débat sur la problématique, séance 9


- 26/11 : Mathias propose d'ajouter à la problématique une partie sur les nombres premiers et les nombres pseudo-aléatoires ; je préfère garder la problématique initiale (« Comment fonctionne la cryptographie moderne, et à quoi sert-elle ? »), les recherches étant déjà faites.
- 28/11, séance 9 (courte, avec conseil de classe) : discussion avec M. Meunier ; le groupe est partagé sur la problématique. Le plan de l'oral ne sera pas forcément un résumé du site (exemple : historique – RSA – programme – nombres premiers).

## 01/12/2003 et 02/12/2003 — Théorème d'Euler, architecture du site


- Durant le weekend : débat « vif » sur le TPE, qui débouche sur une plus grande implication du groupe. Mickaël découvre le **théorème d'Euler**, qui explique pourquoi on retrouve le message initial avec des nombres premiers dans le RSA.
- 01/12 : le site internet se fera, mais le programme pose de trop grandes difficultés ; nous incorporerons peut-être des algorithmes à plusieurs endroits du site.
- 02/12 : présentation de l'architecture du site via une animation flash ; Mathias montre des **scripts VB dans une page HTML** → le site sera en HTML + scripts VB + animations flash.

## 05/12/2003 — Réunion 10 : Blackbox


- Réunion avec les professeurs n°10 : rapport sur l'état d'avancement. **M. Meunier** nous parle de **Blackbox**, un langage qui pourrait nous être utile.
- Durant le weekend : recherches essentiellement sur internet ; Nicolas rédige une documentation sur le RSA, à incorporer au programme final.

## 10/12/2003 — Réunion chez Mathias : partage du travail


Accord sur la forme de la présentation et le partage du travail :

- **Mickaël** : partie mathématique et démonstrations.
- **Nicolas** : recherches historiques et rédaction de l'historique.
- **Nicolas** : le site, les animations flash et le reste.
- **Mathias** : programmation et interactivité du site, et apprend à Mickaël et Nicolas à programmer pour mieux comprendre les algorithmes de cryptage utilisés.

## 11/12/2003 – 14/12/2003 — Le site en ligne, Blackbox, test de Lucas


- 11/12 : mise en ligne du site `http://perso.wanadoo.fr/wakaziva/` ; Mathias étudie Blackbox avec M. Meunier ; nous avons tous une version complète de Blackbox grâce à M. Meunier.
- 12/12, séance 11 : Mathias discute avec M. Meunier de son programme de calcul VB en précision infinie, de l'ActiveX, de Blackbox et de la programmation en général.
- 13/12 : Nicolas se documente sur le **test de primalité de Lucas** et sa programmation.
- 14/12 : Nicolas rédige la plupart des parties du site et les illustre ; interface améliorée, navigation plus intuitive. Il faudra compléter chaque partie.

## 15/12/2003 et 17/12/2003 — Design, historique, grille de Vigenère


- 15/12 : certaines images du site refaites, fautes d'orthographe corrigées.
- 17/12 : Mickaël travaille le **design** du site. Nicolas termine les recherches historiques (*Sciences et Vie* Hors-série juillet 2003, Junior, et internet).
- Nicolas et Mickaël ont tenté d'adapter un programme VB en anglais : chaque lettre est codée séparément, **moins efficace que la grille de Vigenère**. Nous demanderons peut-être à un grand site la réutilisation de certaines applets Java ou scripts (très peu — c'est d'abord notre TPE).

## 19/12/2003 et 31/12/2003 — Liste « à faire », site terminé


- 19/12 — à faire (séance 12) : améliorer le site (design, …), compléter les parties du site, faire des animations et des schémas, avancer la programmation (Mathias). **Toutes les recherches sont effectuées.** Mickaël demande à Mme Malric des précisions sur la « chose » d'Euler.
- Durant les vacances : Mickaël travaille le design régulièrement ; Nicolas rédige chaque partie du site durant la première semaine.
- 31/12 : **le site est totalement fini** ; le design de Mickaël a été amélioré par un internaute (il posait de gros problèmes).

## 02/01/2004 — Nombres premiers indispensables au RSA


- Vacances (suite) : correction de l'incompatibilité avec les navigateurs alternatifs (Firebird, Opéra, …) autres qu'Internet Explorer ; la problématique est repensée en fonction du contenu final du site.
- Certaines parties contiennent des « copier-coller » d'autres sites — lues, comprises et corrigées ; nous les réécrireons si le besoin s'en fait sentir.
- Le site est **référencé sur Google**.
- 02/01/2004 : Nicolas a démontré la **nécessité des nombres premiers dans le RSA**.

## 03/01/2004 — « Ça y est ! Le programme marche ! »


- Démonstration à l'aide du **petit théorème de Fermat**.
- Un article de *Pour la Science* (janvier 2000) est très critique vis-à-vis du RSA ; l'algorithme d'**exponentiation rapide** décrit ne semblait pas toujours fonctionner après adaptation sur **TI-83 Plus** (encadré de l'article collé dans le cahier).
- 03/01 : **« Ça y est ! Le programme marche ! Il fallait faire `x = R×P [n]` quand `J = 1`. »** Je vais l'incorporer dans le site.

## Janvier 2004 — Programmation, historique, entropie


- **Mathias** programme.
- **Nicolas** finit l'historique (attente avant implémentation) et peaufine le site.
- **Mickaël** approfondit la transposition et l'entropie (formules).
- Les programmes de Mathias seront dans des pages web hébergées sur son PC et, pourquoi pas, dans des `.exe`.

---

*Fin du carnet de bord.*
