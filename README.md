# Terminum homepage

The build spec and a working demo of the Terminum homepage, with its scroll animations and its desktop, tablet and mobile layouts.

- [docs/SPEC.md](docs/SPEC.md): the build spec. Start here.
- [docs/FIGMA-ANNOTATIONS.md](docs/FIGMA-ANNOTATIONS.md): the Figma annotations as text.
- [demo/](demo): the demo. Plain HTML, CSS and JavaScript, no build step and no dependencies.

## Run the demo

```sh
cd demo
python3 -m http.server 8000
```

Open http://localhost:8000.

## What is in the demo

| File | Purpose |
| --- | --- |
| `index.html` | Markup and copy |
| `styles.css` | Tokens (same names as the Figma variables), layout, light and dark themes |
| `motion.config.js` | Every scroll distance, duration and easing |
| `main.js` | Scroll animations and interactions |
| `tuner.js`, `tuner.css` | The "Tune motion" review panel. Do not ship these. |
| `assets/`, `fonts/` | Images, icons and self-hosted fonts (Manrope, Geist, DM Mono) |

To change the motion, tune it with the "Tune motion" button in the demo, press "Copy values", and update `motion.config.js` and the tables in the spec.

Some copy and numbers are placeholders. The spec lists what to confirm before launch.
