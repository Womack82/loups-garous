# Loups-garous : le maître du jeu qui raconte

Une app web pour jouer aux Loups-garous : le maître du jeu peut être l'app, ou une personne guidée par l'app. Il raconte la partie à voix haute, appelle les rôles la nuit, compte les votes et annonce les morts. Tout le monde autour de la table joue.

## Quatre façons de jouer

- **Chacun son téléphone** (recommandé) : chaque joueur rejoint la partie avec un code ou un QR code, puis répond en silence sur son téléphone. L'appareil du maître du jeu raconte la partie. On peut aussi jouer sur cet appareil (« Je joue aussi sur cet appareil ») : il n'y a donc pas besoin d'un téléphone en plus. Ce mode demande Firebase (voir plus bas).
- **L'appareil fait le tour** : un seul appareil, passé de main en main chaque nuit. Chaque joueur reçoit une question, même s'il n'a rien à faire, pour que personne ne se trahisse.
- **Un appareil au centre** : chaque rôle appelé ouvre les yeux et vient toucher l'appareil posé au milieu de la table.

- **Un maître du jeu humain** : une personne ne joue pas. Elle tient l'appareil et lit à voix haute les textes affichés, puis touche les choix que les joueurs lui désignent en silence. Pas de voix de synthèse dans ce mode, mais la musique de nuit reste disponible. Le maître du jeu peut afficher les rôles de tous à tout moment.

Les trois derniers modes marchent sans aucune configuration.

## Mise en ligne avec GitHub Pages

1. Dans le dépôt, ouvrez **Settings › Pages**.
2. Sous « Build and deployment », choisissez **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`. Enregistrez.
3. Une à deux minutes plus tard, l'app est en ligne à l'adresse `https://<votre-compte>.github.io/<nom-du-dépôt>/`.

## Activer le mode « Chacun son téléphone » (Firebase, gratuit)

1. Allez sur <https://console.firebase.google.com> et créez un projet. Google Analytics n'est pas nécessaire.
2. **Authentication › Commencer › Sign-in method** : activez **Anonyme**.
3. **Realtime Database › Créer une base de données** : choisissez une région (par exemple europe-west1), puis démarrez en **mode verrouillé**.
4. Dans l'onglet **Règles** de la base, collez le contenu du fichier `database.rules.json` de ce dépôt, puis cliquez sur **Publier**.
5. **Paramètres du projet** (roue dentée) **› Vos applications** : ajoutez une application **Web** (icône `</>`). Firebase affiche alors un objet `firebaseConfig`.
6. Dans le fichier `firebase-config.js` de ce dépôt, remplacez `null` par :

   ```js
   window.FIREBASE_CONFIG = { config: {
     apiKey: "…",
     authDomain: "….firebaseapp.com",
     databaseURL: "https://…firebasedatabase.app",
     projectId: "…",
     appId: "…"
   } };
   ```

   Recopiez ces valeurs depuis l'objet `firebaseConfig`. Vérifiez que `databaseURL` est bien présent : il est affiché sur la page Realtime Database.
7. Dans **Authentication › Paramètres › Domaines autorisés**, ajoutez `<votre-compte>.github.io`.

Ces clés ne sont pas des secrets : elles peuvent être publiques. Ce sont les règles de la base qui protègent les données. Chaque joueur ne peut lire que sa propre carte, et seul le maître du jeu voit les réponses.

## Voix naturelles avec Google Cloud Text-to-Speech (facultatif)

Sans configuration, le maître du jeu parle avec la voix de l'appareil. Pour des voix beaucoup plus naturelles (voix « Chirp 3 HD »), qui sont les mêmes sur tous les appareils :

1. **Activer la facturation.** Dans la console Firebase, passez le projet au forfait **Blaze** (en bas à gauche : « Mettre à niveau »). Google exige une carte bancaire, même pour rester dans la partie gratuite.
2. **Fixer une alerte de budget.** Dans <https://console.cloud.google.com/billing>, ouvrez **Budgets et alertes** et créez un budget de 5 € avec alerte par e-mail.
3. **Activer l'API.** Ouvrez <https://console.cloud.google.com/apis/library/texttospeech.googleapis.com>, choisissez votre projet en haut de la page, puis cliquez sur **Activer**.
4. **Créer la clé.** Dans <https://console.cloud.google.com/apis/credentials>, cliquez sur **Créer des identifiants › Clé API**, puis modifiez la clé :
   - **Restrictions relatives aux applications** : *Sites Web*, ajoutez `https://womack82.github.io/*` ;
   - **Restrictions relatives aux API** : *Restreindre la clé*, cochez uniquement **Cloud Text-to-Speech API** ;
   - Enregistrez.
5. **Limiter l'usage (conseillé).** Dans <https://console.cloud.google.com/apis/api/texttospeech.googleapis.com/quotas>, baissez le nombre de requêtes par minute, par exemple à 60.
6. Mettez la clé dans `firebase-config.js` : `window.GOOGLE_TTS_KEY = "AIza…";`

La clé est visible dans le code de la page, mais elle ne fonctionne que depuis votre site et uniquement pour la synthèse vocale. Le quota et l'alerte de budget limitent le risque en cas d'abus. Une partie représente environ 10 000 à 20 000 caractères, très en dessous du quota gratuit mensuel de Google. Consultez la grille tarifaire actuelle de Google pour les montants exacts.

Ensuite, dans l'écran des cartes, choisissez une voix dans « Voix Google, très naturelles » et écoutez-la. Si le service ne répond pas, l'app reprend automatiquement la voix de l'appareil.

## Voix et musique

La voix du maître du jeu est celle du navigateur. Vous pouvez choisir la voix française, sa vitesse et son ton, et l'écouter avant de jouer. Chrome et Edge proposent de bonnes voix. Sur iPhone et Mac, d'autres voix se téléchargent dans Réglages › Accessibilité › Contenu énoncé. La musique de nuit est générée directement par l'app.

## Fichiers

- `index.html` : toute l'app.
- `firebase-config.js` : la configuration Firebase, à remplir.
- `database.rules.json` : les règles de sécurité de la base.
- `qrcode.min.js` : génère le QR code (bibliothèque qrcodejs, licence MIT).
