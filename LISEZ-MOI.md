# Portfolio — Andema Josué (Andy)

Site portfolio statique en **HTML, CSS et JavaScript purs** (aucun framework, aucune étape de build).

## Structure du dossier

- `index.html` — Contenu sémantique, SEO, Open Graph, galerie projets et formulaire de contact.
- `style.css` — Thème clair/sombre via variables CSS, palette inspirée du lac Kivu et du drapeau congolais.
- `script.js` — Gestion du thème (`localStorage` sécurisé), galerie miniatures + modale `<dialog>`, validation du formulaire (`mailto:`).
- `IMG/` — Aperçus SVG d'exemple pour les 7 projets (4 images par projet).
- `CV.pdf` — **À ajouter** dans ce même dossier pour activer le téléchargement du CV.

## Endroits à personnaliser

1. **CV** : placez votre fichier `CV.pdf` à la racine du dossier (à côté de `index.html`).
2. **Remplacer les images SVG par vos captures réelles** :
   - Déposez vos captures (`.png`, `.jpg`, `.webp`) dans `IMG/` (format recommandé : ratio proche de `800×520`).
   - Dans `index.html`, remplacez les chemins `IMG/<projet>-1.svg` (à la fois dans `<img src="...">` et dans `data-full="..."` sur chaque miniature).
3. **Liens GitHub / dépôts** :
   - Pour **Immo CD**, **G Stock** et **Medicab**, remplacez la mention `Code privé` si vous ouvrez un dépôt public ou ajoutez une URL de démo.
4. **Formulaire avec Formspree (optionnel)** :
   - Le formulaire ouvre actuellement le client mail (`mailto:josueandy5@gmail.com`).
   - Pour envoyer sans client mail, créez un formulaire gratuit sur https://formspree.io et ajoutez `action="https://formspree.io/f/VOTRE_ID" method="POST"` sur `<form id="contact-form">`.

## Publier gratuitement

### Option A : GitHub Pages
1. Créez un dépôt public sur GitHub (ex. `portfolio` ou `andymar1204.github.io`).
2. Envoyez tous les fichiers (`index.html`, `style.css`, `script.js`, `CV.pdf`, et le dossier `IMG/`).
3. Dans **Settings → Pages**, sélectionnez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
4. Votre site sera en ligne en quelques minutes à l'adresse `https://andymar1204.github.io/portfolio/` (ou directement `https://andymar1204.github.io/`).

### Option B : Netlify (glisser-déposer)
1. Connectez-vous sur https://app.netlify.com/drop.
2. Glissez-déposez le dossier `portfolio-andema-josue`.
3. Votre site est immédiatement en ligne avec HTTPS gratuit.
