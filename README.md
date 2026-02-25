# ⚡ VibeTools — Les meilleurs outils IA en 2026

Le répertoire francophone #1 des outils IA gratuits et premium.

## 🚀 Features

- 🔍 Recherche instantanée
- 🏷️ Filtres par catégorie (12 catégories)
- 💰 Filtres par prix (Gratuit / Freemium / Premium)
- 📱 Responsive design
- ⌨️ Raccourci clavier ⌘K
- 🌙 Dark mode natif
- ⚡ 0 dépendance, HTML/CSS/JS pur

## 📂 Structure

```
vibetools/
├── index.html    # Page principale
├── style.css     # Styles (dark mode)
├── tools.js      # Base de données des outils
├── app.js        # Logique de filtrage/recherche
└── README.md     # Ce fichier
```

## 🛠️ Stack

- HTML5 / CSS3 / Vanilla JS
- Google Fonts (Inter)
- Pas de framework, pas de build step
- Déployable sur GitHub Pages, Vercel, Netlify

## 📊 Catégories

| Catégorie | Icône | Nombre |
|-----------|-------|--------|
| Chatbots | 💬 | 7 |
| Rédaction | ✍️ | 6 |
| Images | 🎨 | 7 |
| Vidéo | 🎬 | 6 |
| Audio | 🎵 | 5 |
| Code | 💻 | 6 |
| Productivité | 📊 | 5 |
| SEO | 🔍 | 4 |
| Design | 🎯 | 4 |
| Dev Tools | 🛠️ | 5 |
| Business | 💼 | 4 |

## 🚀 Déploiement

```bash
# GitHub Pages
git push origin main
# → Settings > Pages > Deploy from branch

# Vercel
npx vercel

# Netlify
# Drag & drop le dossier
```

## 📝 Ajouter un outil

Éditez `tools.js` et ajoutez un objet :

```js
{
    name: "MonOutil",
    emoji: "🔥",
    category: "code",    // voir catégories ci-dessus
    pricing: "free",     // free | freemium | paid
    desc: "Description courte de l'outil.",
    url: "https://mooutil.com",
    tags: ["tag1", "tag2", "tag3"]
}
```

## 📄 License

MIT — Fait avec ❤️ et beaucoup d'IA.
