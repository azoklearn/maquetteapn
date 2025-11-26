# Site Web - Association des Pénalistes Nancéiens

Site officiel de l'Association des Pénalistes Nancéiens (A.P.Nanceiens), association d'étudiants de la mention Droit Pénal et Sciences Criminelles de la Faculté de Droit de Nancy.

## 🎨 Caractéristiques

- **Design Épuré & Moderne** : Interface élégante reflétant le sérieux d'une association de droit pénal
- **Animations Smoothes** : Transitions fluides et effets de parallaxe
- **Responsive Design** : Optimisé pour tous les appareils (mobile, tablette, desktop)
- **Performance Optimisée** : Chargement rapide et animations performantes
- **Accessibilité** : Navigation au clavier et bonnes pratiques d'accessibilité

## 🎨 Palette de Couleurs

- **Primaire** : `#1d3d49` (Bleu foncé) - Sérieux et professionnalisme
- **Secondaire** : `#a58f6d` (Beige/Or) - Élégance et distinction
- **Blanc** : `#ffffff`
- **Texte** : `#1a1a1a` / `#666666`

## 📁 Structure du Projet

```
appnanc/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # Interactions JavaScript
└── README.md           # Documentation
```

## 🚀 Sections du Site

1. **Hero Section** : Présentation impactante avec titre animé
2. **À Propos** : Présentation de l'association et ses missions
3. **Événements** : Liste des conférences et activités à venir
4. **Boutique** : Vente du mug officiel A.P.Nanceiens via HelloAsso
5. **Équipe** : Présentation des membres du bureau
6. **Contact** : Formulaire de contact et informations pratiques

## ✨ Fonctionnalités

### Navigation
- Navigation sticky avec effet de scroll
- Menu mobile responsive avec animation hamburger
- Liens de navigation actifs selon la section visible
- Scroll smooth vers les sections

### Animations
- Animations au scroll (fade-in, slide)
- Effet parallaxe sur le hero
- Compteur animé pour les statistiques
- Transitions smoothes sur tous les éléments interactifs

### Boutique en Ligne
- Section dédiée au mug officiel
- Intégration HelloAsso sécurisée
- Effet 3D sur l'image produit
- Animation de flottement du mug
- Badges d'édition limitée
- Cartes d'informations (livraison, paiement, soutien)

### Formulaire de Contact
- Validation des champs
- Animation des labels
- Message de confirmation stylisé
- Design épuré et accessible

### Effets Premium
- Curseur personnalisé (desktop uniquement)
- Hover effects sur les cartes
- Effet 3D au survol sur le produit
- Ombres et profondeurs subtiles
- Typography hiérarchisée

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : 
  - Variables CSS
  - Flexbox & Grid
  - Animations et transitions
  - Media queries pour le responsive
- **JavaScript Vanilla** :
  - Manipulation du DOM
  - Event listeners
  - Intersection Observer
  - Scroll animations
  - Form handling

## 📱 Responsive Breakpoints

- **Mobile** : < 768px
- **Tablet** : 768px - 991px
- **Desktop** : > 992px

## 🎯 Optimisations

- Animations performantes avec `transform` et `opacity`
- Throttle/Debounce pour les événements de scroll
- Lazy loading des images
- Minification possible pour la production
- CSS organisé et commenté

## 🚀 Installation & Utilisation

### Méthode Simple
1. Ouvrez simplement le fichier `index.html` dans votre navigateur

### Avec un serveur local (recommandé)
```bash
# Avec Python 3
python -m http.server 8000

# Avec PHP
php -S localhost:8000

# Avec Node.js (http-server)
npx http-server
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 📝 Personnalisation

### Modifier les Couleurs
Dans `styles.css`, modifiez les variables CSS :
```css
:root {
    --primary-color: #1d3d49;
    --secondary-color: #a58f6d;
}
```

### Ajouter du Contenu
- **Événements** : Dupliquez un bloc `.event-card` dans `index.html`
- **Membres** : Ajoutez des éléments `.team-member`
- **Images** : Remplacez les URLs des images dans les balises `<img>`

### Connecter le Formulaire
Dans `script.js`, remplacez la partie formulaire par votre backend :
```javascript
// Dans la fonction submit du formulaire
fetch('votre-api-endpoint', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
});
```

## 🎓 Informations de Contact

**Association des Pénalistes Nancéiens**  
Faculté de Droit, Sciences Économiques et Gestion  
13 Place Carnot  
54000 Nancy

**Email** : [a.p.nanceiens@gmail.com](mailto:a.p.nanceiens@gmail.com)  
**Téléphone** : [06 37 22 46 31](tel:+33637224631)  
**Instagram** : [@a.p.nanceiens](https://www.instagram.com/a.p.nanceiens/)  
**HelloAsso** : [Page officielle](https://www.helloasso.com/associations/association-des-penalistes-nanceiens)

## 📄 Licence

Tous droits réservés © 2024 Association des Pénalistes Nancéiens

---

**Développé avec passion pour promouvoir l'excellence en droit pénal** ⚖️

