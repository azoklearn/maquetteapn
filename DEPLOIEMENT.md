# Guide de Déploiement - Site A.P.Nanceiens

Ce guide vous explique comment mettre en ligne votre site web.

## 🚀 Options de Déploiement (Toutes GRATUITES)

### Option 1 : GitHub Pages (Recommandée) ⭐

**Avantages** : Gratuit, simple, URL personnalisable, SSL inclus

#### Étapes :

1. **Créer un compte GitHub** (si vous n'en avez pas) : [github.com](https://github.com)

2. **Créer un nouveau dépôt** :
   - Cliquez sur "New repository"
   - Nom : `apnanceiens-website`
   - Public
   - Créez le dépôt

3. **Uploader vos fichiers** :
   - Dans votre dépôt, cliquez sur "Add file" > "Upload files"
   - Glissez-déposez TOUS les fichiers du site
   - Commit les changements

4. **Activer GitHub Pages** :
   - Allez dans Settings > Pages
   - Source : "Deploy from a branch"
   - Branch : "main" + folder "/ (root)"
   - Save

5. **Votre site sera disponible à** :
   ```
   https://VOTRE-USERNAME.github.io/apnanceiens-website/
   ```

#### Domaine personnalisé (optionnel) :
- Achetez un domaine (ex: apnanceiens.fr sur OVH, Gandi, etc.)
- Dans Settings > Pages > Custom domain
- Entrez votre domaine
- Configurez les DNS chez votre registrar

---

### Option 2 : Netlify 🌐

**Avantages** : Très simple, déploiement automatique, SSL gratuit, formulaires intégrés

#### Étapes :

1. Allez sur [netlify.com](https://www.netlify.com/)
2. Créez un compte
3. Glissez-déposez le dossier `appnanc` sur la page
4. Votre site est en ligne instantanément !
5. URL fournie : `random-name.netlify.app` (personnalisable)

#### Pour un domaine personnalisé :
- Domain settings > Add custom domain

---

### Option 3 : Vercel 🚀

**Avantages** : Performance optimale, SSL automatique, CDN global

#### Étapes :

1. Allez sur [vercel.com](https://vercel.com/)
2. Créez un compte
3. "Add New Project" > "Import" votre dossier
4. Déployez
5. URL fournie : `project-name.vercel.app`

---

### Option 4 : Hébergement Web Classique (OVH, o2switch, etc.) 🏢

**Avantages** : Contrôle total, peut héberger backend PHP

#### Étapes :

1. Achetez un hébergement web (environ 3-5€/mois)
2. Accédez à votre cPanel ou FTP
3. Uploadez tous les fichiers dans le dossier `public_html` ou `www`
4. Votre site est accessible via votre domaine

---

## 📋 Checklist Avant Déploiement

Vérifiez que tout est prêt :

- [ ] Toutes les informations de contact sont correctes
- [ ] Le lien HelloAsso du mug fonctionne
- [ ] Les liens Instagram fonctionnent
- [ ] Le formulaire de contact est configuré (voir CONFIGURATION_EMAIL.md)
- [ ] Les images s'affichent correctement
- [ ] Le site est responsive (testez sur mobile)
- [ ] Aucune erreur dans la console du navigateur

## 🔧 Configuration Post-Déploiement

### 1. Google Analytics (optionnel)
Pour suivre les statistiques de visite :

Ajoutez avant `</head>` dans `index.html` :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. Favicon (optionnel)
Ajoutez votre favicon dans `<head>` :
```html
<link rel="icon" type="image/png" href="favicon.png">
```

### 3. Meta Tags pour les Réseaux Sociaux
Déjà inclus dans le site ! Vérifiez qu'ils sont corrects.

## 🔒 Sécurité & Maintenance

### SSL/HTTPS
Toutes les options gratuites ci-dessus incluent SSL automatique.

### Mises à jour
- Modifiez les fichiers en local
- Re-uploadez sur votre hébergement
- Ou commitez sur GitHub (auto-déploiement)

### Sauvegardes
- Gardez toujours une copie locale
- GitHub = sauvegarde automatique

## 📱 Tester le Site

Avant de partager le lien :

1. **Testez sur différents navigateurs** :
   - Chrome
   - Firefox
   - Safari
   - Edge

2. **Testez sur différents appareils** :
   - Mobile (iPhone & Android)
   - Tablette
   - Desktop

3. **Vérifiez** :
   - Tous les liens fonctionnent
   - Le formulaire affiche bien la confirmation
   - Les animations sont fluides
   - Le menu mobile fonctionne

## 🎯 URL Recommandées

Pour votre bio Instagram, utilisez :
- Lien direct boutique : `votre-site.com/#boutique`
- Lien contact : `votre-site.com/#contact`
- Lien événements : `votre-site.com/#evenements`

## 💡 Conseils

1. **Nom de domaine suggéré** : `apnanceiens.fr` ou `penalistes-nancy.fr`
2. **Hébergement gratuit** = suffisant pour une association étudiante
3. **Mettez à jour** régulièrement la section événements
4. **Partagez** le lien sur votre Instagram !

## 🆘 Besoin d'Aide ?

- Consultez les documentations des plateformes
- Contactez votre développeur
- Forums : Stack Overflow, Reddit /r/webdev

---

## 📧 Contacts Intégrés

✅ Email : a.p.nanceiens@gmail.com  
✅ Téléphone : 06 37 22 46 31  
✅ Instagram : @a.p.nanceiens  
✅ HelloAsso : Lien mug intégré  

**Votre site est prêt à être déployé ! 🎉**

Bonne chance avec votre association ! ⚖️

