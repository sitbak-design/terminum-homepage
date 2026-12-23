# Instructions for the implementing agent

Build the Terminum website from this repo and the [Figma file](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291): Homepage, Team and Contact, each on desktop, tablet and mobile, in light and dark.

## Read in this order

1. [docs/SPEC.md](docs/SPEC.md): homepage layout, motion, interactions, acceptance checklist.
2. [docs/COMPONENTS.md](docs/COMPONENTS.md): components, variants, text styles.
3. [docs/PAGES.md](docs/PAGES.md): Team and Contact.
4. [tokens/tokens.css](tokens/tokens.css): colors, sizes, spacing, radius, shadows. `tokens.json` holds the same data for a build tool.
5. [demo/](demo): run it and scroll through it before you write motion code.
6. [docs/images/](docs/images): the expected result at each breakpoint.
7. [docs/FIGMA-ANNOTATIONS.md](docs/FIGMA-ANNOTATIONS.md): the designer's notes on each layer.

## Which source wins

1. Motion and behaviour: `docs/SPEC.md`, then the demo.
2. Homepage look and copy: the [Homepage / Desktop / Light](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291) frame in Figma. For the hero, use [Hero, deploying](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11445) and [Hero, live](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11598) instead.
3. The homepage tablet, mobile and dark frames in Figma lag behind desktop light in places. Follow the demo and the spec there.
4. Team and Contact: the Figma frames for those pages.

If two sources still disagree, ask. Do not guess.

## Rules

- Use the stack of the project you are building in. The demo is a reference, not a framework choice. Port its logic, keep its numbers.
- Keep every motion value in one config file, like `demo/motion.config.js`.
- Use tokens by name. Do not use `primitive/*` values or raw hex colors in components.
- Headlines that are split into several layers in Figma are one heading in code. Each page has one `h1`.
- Never intercept scrolling. Pinned sections use `position: sticky`.
- Support `prefers-reduced-motion`, keyboard use and screen readers as described in the spec.
- Reuse the files in `demo/assets` and `demo/fonts`. Do not redraw icons or logos.
- Do not ship `tuner.js`, `tuner.css` or the "Tune motion" button.
- Do not invent copy, numbers, customer names or links. Use the ones provided and list what is missing.

## Suggested order of work

1. Tokens, fonts and the light and dark themes.
2. Shared components, navigation and footer.
3. The homepage as a static page at all three breakpoints.
4. Homepage motion, in page order: hero card loop, statement, how it works, then the smaller animations.
5. Team and Contact, with the form states.
6. The acceptance checklist in the spec, at every size it lists.

## Done means

- Every item in the acceptance checklist in `docs/SPEC.md` passes.
- Each page matches the reference images, or Figma for Team, at 1600, 834 and 390px wide.
- The items in "Content to confirm before launch" are confirmed or reported as open.
