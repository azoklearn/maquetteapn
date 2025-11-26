# Configuration du Formulaire de Contact

Le formulaire de contact est actuellement configuré pour afficher un message de confirmation. Pour recevoir réellement les messages par email, vous avez plusieurs options :

## Option 1 : Utilisation Simple (Recommandée pour débuter) ✅

Le formulaire ouvre actuellement le client email par défaut de l'utilisateur. Pour activer cette fonctionnalité :

Dans `script.js`, ligne ~130, **décommentez** cette ligne :
```javascript
window.location.href = `mailto:a.p.nanceiens@gmail.com?subject=${subject}&body=${body}`;
```

**Avantages** : Aucune configuration, fonctionne immédiatement  
**Inconvénients** : L'utilisateur doit avoir un client email configuré

## Option 2 : Service Formspree (Gratuit jusqu'à 50 soumissions/mois) 📧

1. Créez un compte sur [Formspree.io](https://formspree.io/)
2. Créez un nouveau formulaire et obtenez votre endpoint
3. Modifiez le formulaire dans `index.html` :

```html
<form class="contact-form" action="https://formspree.io/f/VOTRE_ID" method="POST">
```

4. Dans `script.js`, modifiez la fonction submit pour utiliser Formspree :

```javascript
contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    try {
        const response = await fetch(this.action, {
            method: 'POST',
            body: new FormData(this),
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            showNotification('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.', 'success');
            this.reset();
        } else {
            showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
        }
    } catch (error) {
        showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
    }
});
```

## Option 3 : Service EmailJS (Gratuit jusqu'à 200 emails/mois) 📨

1. Créez un compte sur [EmailJS.com](https://www.emailjs.com/)
2. Configurez votre service email (Gmail, etc.)
3. Créez un template d'email
4. Ajoutez le SDK EmailJS dans `index.html` (avant la fermeture du `</body>`) :

```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script type="text/javascript">
   (function(){
      emailjs.init("VOTRE_PUBLIC_KEY");
   })();
</script>
```

5. Modifiez la fonction submit dans `script.js` :

```javascript
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    emailjs.sendForm('VOTRE_SERVICE_ID', 'VOTRE_TEMPLATE_ID', this)
        .then(function() {
            showNotification('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.', 'success');
            contactForm.reset();
        }, function(error) {
            showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
            console.log('FAILED...', error);
        });
});
```

## Option 4 : Backend Personnalisé (Pour usage avancé) 🚀

Si vous avez un serveur backend (PHP, Node.js, Python, etc.), vous pouvez créer votre propre endpoint.

### Exemple avec PHP simple :

Créez un fichier `contact.php` :

```php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $niveau = htmlspecialchars($_POST['niveau']);
    $message = htmlspecialchars($_POST['message']);
    
    $to = "a.p.nanceiens@gmail.com";
    $subject = "Contact depuis le site - " . $name;
    $body = "Nom: $name\nEmail: $email\nNiveau: $niveau\n\nMessage:\n$message";
    $headers = "From: $email\r\nReply-To: $email";
    
    if (mail($to, $subject, $body, $headers)) {
        http_response_code(200);
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false]);
    }
}
?>
```

Puis dans `script.js` :

```javascript
const response = await fetch('contact.php', {
    method: 'POST',
    body: new FormData(this)
});
```

## Recommandation 🎯

Pour une association étudiante, je recommande **Formspree** (Option 2) :
- ✅ Gratuit pour votre usage
- ✅ Configuration en 5 minutes
- ✅ Protection anti-spam intégrée
- ✅ Notifications par email
- ✅ Aucun serveur à gérer

---

## Configuration Actuelle

**Email de réception** : a.p.nanceiens@gmail.com  
**Méthode actuelle** : Notification affichée + console.log  
**Pour activer l'envoi** : Choisissez une des options ci-dessus

Pour toute question, consultez la documentation ou contactez votre développeur.

