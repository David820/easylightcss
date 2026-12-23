# easylightcss

A lightweight, easy-to-use utility CSS stylesheet for web projects.

## Documentation

> **Full documentation:** For the complete list of classes, guides, and examples, visit **[easylightcss.com](https://easylightcss.com)**.

## Installation

Install `easylightcss` in your project with npm:

```bash
npm install easylightcss
```

## Usage

Import `easylightcss/easylight.min.css` in your code. For example with **Vue.js**, in `src/main.js` (or `src/main.ts`):

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'easylightcss/easylight.min.css'
import './style.css'

createApp(App).use(router).mount('#app')
```

## Example

A simple contact form using `easylightcss` classes:

```html
<form class="brd01 pa1 df fxdc gp1">
  <p>Example</p>
  <input type="text" class="brd01 pa05">
  <input type="text" class="brd01 pa05">
  <textarea class="brd01 pa05"></textarea>
  <button class="cta-btn pa05 wimax fz1 notallowed ttu">Send</button>
</form>
```

> **Note:** The `.cta-btn` class is not provided by `easylightcss`. Add it to your own `style.css` to customize the button appearance.

## Responsive breakpoints

Breakpoints are **desktop-first** (`max-width`). Base classes target large screens, and prefixed classes override them below a given width.

Order in the CSS: `xl` → `md` → `sm` (`sm` comes last so it takes priority on mobile).

| Prefix | Max-width | Target |
| --- | ---: | --- |
| `xl-` | 1480px | Laptop and below |
| `md-` | 1080px | Tablet and below |
| `sm-` | 640px | Mobile and below |

Example:

```html
<div class="df row sm-fxdc gp2 sm-gp1">
  <div class="wipr50 sm-wipr100">A</div>
  <div class="wipr50 sm-wipr100">B</div>
</div>
```

## Development

`easylight.css` is a generated file (do not edit it by hand).

```bash
npm run build
```

The source is in `src/build.mjs` (a Node script with no dependencies). The build generates both `easylight.css` and `easylight.min.css`.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
