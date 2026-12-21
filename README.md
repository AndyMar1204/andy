# Portfolio — Andy Josué

Portfolio professionnel d'Andy Josué, développeur Web & Mobile.
Site statique en **HTML, CSS et JavaScript purs** : aucun framework, aucune dépendance, aucune étape de build.
Il se publie tel quel sur GitHub Pages (ou Netlify, Cloudflare Pages…).

## Structure

```
index.html                 Accueil : Hero, About, Services, Projects, Skills, Experience, Testimonials, Contact
projects/<slug>.html       Une page de détail par projet (Medicab, 360Diagnostics, ImmoRDC, gStock, Kivu Kop, School Management)
404.html                   Page d'erreur (GitHub Pages la sert automatiquement)
assets/css/main.css        Design tokens (couleurs, typo), thèmes clair/sombre, composants
assets/js/main.js          Thème, menu mobile, animations, filtres projets, galerie, formulaire
assets/img/projects/       Visuels des projets (actuellement des maquettes SVG illustratives)
assets/img/icons/          Logos des technologies (Devicon, licence MIT)
assets/img/og-image.png    Image de partage (LinkedIn, WhatsApp, X…)
robots.txt, sitemap.xml    SEO
```

## À compléter (rechercher `TODO(Andy)` dans le code)

| Élément | Où | Action |
| --- | --- | --- |
| CV | `assets/CV-Andy-Josue.pdf` | Déposer le fichier PDF (le bouton « Download CV » pointe déjà dessus). |
| Photo | `index.html`, bloc `.avatar` | Ajouter `assets/img/andy-josue.jpg` et remplacer le monogramme par la balise `<img>` en commentaire. |
| Upwork | `index.html`, liens sociaux (hero + contact) | Remplacer l'URL et retirer l'attribut `hidden` du `<li>`. |
| Formulaire | `index.html`, `<form id="contact-form">` | Créer un formulaire gratuit sur https://formspree.io et remplacer `YOUR_FORM_ID`. Sans cela, le formulaire ouvre le client e-mail du visiteur. |
| Captures réelles | `assets/img/projects/` | Remplacer les SVG par de vraies captures (format 800×520 ou 1600×1040, WebP/JPG) puis retirer la mention « Illustrative preview ». |
| Kivu Kop, School Management | `projects/kivu-kop.html`, `projects/school-management.html` | Compléter problème, rôle, technologies, fonctionnalités et liens (s'inspirer de `projects/medicab.html`). |
| Liens démo / GitHub | pages projets, bloc `.case-links` | Ajouter un bouton par lien disponible. |
| Témoignages | `index.html`, section `#testimonials` | Retirer `hidden` et remplir avec de vrais avis clients. |
| Chiffres du hero | `index.html`, bloc `.stats` | Vérifier ou supprimer (repris de l'ancienne version du site). |

## Ajouter un projet

1. Copier une page de `projects/` et l'adapter (titre, description, balises meta, JSON-LD).
2. Ajouter une carte dans la grille `#work` de `index.html` (copier un `<article class="project-card">`).
   L'attribut `data-categories` (web, mobile, backend, wordpress) alimente les filtres.
3. Ajouter l'URL dans `sitemap.xml`.

## Version française

L'anglais est la langue par défaut. Pour ajouter le français : dupliquer les pages dans `/fr/`,
préfixer les chemins des ressources par `../`, mettre `lang="fr"` et décommenter les balises `hreflang` dans le `<head>`.

## Tester en local

```bash
cd ..            # dossier parent du dépôt
python3 -m http.server 8000
# puis ouvrir http://localhost:8000/andy/
```

## Publier sur GitHub Pages

Le site est servi depuis la racine de la branche `main` (Settings → Pages → Branch `main` / `root`).
Si le dépôt ou le domaine change, mettre à jour l'URL `https://andymar1204.github.io/andy/`
dans les balises `canonical`/Open Graph, dans `sitemap.xml`, `robots.txt` et les liens de `404.html`.
