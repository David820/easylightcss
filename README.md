
# easylightcss

Une feuille de style CSS utilitaire, légère et simple à utiliser pour vos projets web.

## Installation

Téléchargez `easylightcss` dans votre projet :

Via npm
```bash
npm install easylightcss
```

## Utilisation

Importez `easylightcss` dans votre code. Par exemple avec **Vue.js**, dans `src/main.js` :

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'easylightcss'
import './style.css'

createApp(App).use(router).mount('#app')
```

## Exemple

Voici un exemple de formulaire de contact utilisant les classes de `easylightcss` :

```html
<form class="brd01 pa1 df fxdc gp1">
  <p>Exemple</p>
  <input type="text" class="brd01 pa06">
  <input type="text" class="brd01 pa06">
  <textarea class="brd01 pa06"></textarea>
  <button class="cta-btn pa06 wimax fz1 notalcup ttu">Envoyer</button>
</form>
```

> **Note :** la classe `.cta-btn` doit être ajoutée à votre fichier `style.css` pour personnaliser l'apparence du bouton.

## Licence


Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.
