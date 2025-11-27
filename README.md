# Poterie de Grès - Site Web HTML/CSS/JS

Site vitrine en HTML/CSS/JS pur pour la Poterie de Grès de Pascal Duguet.

## Structure du site

```
poterie-html/
├── index.html              # Page d'accueil
├── mes-poteries.html       # Page Mes poteries
├── galerie.html            # Page Galerie
├── artiste.html            # Page L'artiste
├── stages-visites.html     # Page Stages & visites
├── oya.html                # Page Oya (irrigation)
├── evenements.html         # Page Événements
├── contact.html            # Page Contact
├── assets/
│   ├── css/
│   │   └── styles.css      # Tous les styles du site
│   ├── js/
│   │   └── script.js       # JavaScript (menu burger, formulaire)
│   └── img/                # Toutes les images
└── README.md               # Ce fichier
```

## Installation

1. Décompressez le fichier ZIP
2. Ouvrez `index.html` dans votre navigateur
3. Le site fonctionne directement sans serveur

## Hébergement

Pour mettre le site en ligne, uploadez tous les fichiers sur votre hébergeur web via FTP.
Le site fonctionnera sur n'importe quel hébergement web (OVH, O2Switch, etc.).

## Personnalisation

### Modifier les images

- Remplacez les fichiers dans `assets/img/` en conservant les mêmes noms
- Ou modifiez les chemins dans les fichiers HTML

### Modifier les textes

- Ouvrez les fichiers HTML avec un éditeur de texte
- Recherchez les sections marquées "FACILE À MODIFIER"
- Modifiez directement les textes

### Modifier les couleurs

- Ouvrez `assets/css/styles.css`
- Modifiez les variables CSS dans la section `:root`

### Configurer le formulaire de contact (EmailJS)

1. Créez un compte sur https://www.emailjs.com/
2. Configurez un service email et un template
3. Dans `contact.html`, décommentez la ligne du SDK EmailJS
4. Dans `assets/js/script.js`, suivez les instructions TODO
5. Remplacez les identifiants par les vôtres

### Ajouter la vidéo YouTube

Dans `artiste.html`, remplacez `VIDEO_ID` par l'identifiant de votre vidéo YouTube.
Exemple : si votre vidéo est `youtube.com/watch?v=ABC123`, remplacez par `ABC123`.

## Compatibilité

- ✅ Tous navigateurs modernes (Chrome, Firefox, Safari, Edge)
- ✅ Responsive (mobile, tablette, desktop)
- ✅ Pas de dépendances externes (sauf EmailJS optionnel)

## Support

Pour toute question sur la personnalisation du site, consultez les commentaires
dans les fichiers HTML et CSS qui contiennent des instructions détaillées.
