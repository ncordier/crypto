# TPE Cryptographie — version modernisée (2026)

Version modernisée du site TPE original de 2004, sans modifier les fichiers d'origine.

## Structure

```
.
├── index.html              # Page d'accueil
├── sommaire.html           # Sommaire (chapitres 2004 + ajouts 2026)
├── demos.html              # Démos interactives (César, Vigenère, Atbash, SHA-256, RSA)
├── mise-a-jour-2026.html   # Mise à jour 2026 — CONTENU GÉNÉRÉ PAR IA (avertissement affiché)
├── chapitres/
│   └── 1.html … 10.html    # Les 10 chapitres originaux de 2004, contenu préservé
├── documents/
│   ├── index.html          # Index des synthèses lisibles en ligne
│   └── fiche-de-synth-se-*.html  # 4 synthèses personnelles (RTF → HTML)
├── archive/                # Site original 2004 (12 .htm) — ressources partagées via ../
├── images/                 # Images + texture 0.jpg + flèches (copie unique)
├── pdfs/                   # PDF originaux (copie unique, aussi utilisés par archive/)
├── plus/                   # Zips originaux prog.zip / perso.zip (copie unique)
├── assets/
│   ├── css/style.css       # Style moderne, palette inspirée de l'original 2004
│   └── js/
│       ├── demos.js         # Démos interactives (BigInt pour RSA), 100 % client-side
│       └── lightbox.js      # Affichage accessible des images agrandies
```

## Contenu original vs. IA

- **Chapitres 1–10, documents/, archive/** : contenu humain original de 2004 (TPE Terminale S),
  avec bandeau « Contenu original — TPE 2004 ».
- **mise-a-jour-2026.html** : rédigée entièrement par IA (Mistral AI, 2026), avertissement en haut
  et en bas de page.
- **demos.html** : outils JavaScript exécutés localement dans le navigateur.

## Déploiement (GitHub Pages)

Le site est à la racine du dépôt. Pour GitHub Pages, publiez la branche, puis
Settings → Pages → Deploy from branch → `/ (root)`.

## Aperçu local

```bash
# depuis la racine du dépôt
python -m http.server 8000
# ouvrir http://localhost:8000
```

## Vérifications

```bash
python3 tools/check_links.py          # liens et ressources locales (toutes les pages)
node --test                           # tests des démos crypto (César, Vigenère, Atbash, SHA-256, RSA)
npx --yes html-validate@9.7.2 "*.html" "chapitres/*.html" "documents/*.html"
```

Ces trois vérifications tournent en CI (GitHub Actions) à chaque push et pull request.
La validation HTML exclut `archive/` (site original 2004 intact) et désactive les règles
de style qui entreraient en conflit avec le contenu d'origine préservé.
