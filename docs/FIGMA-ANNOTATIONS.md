# Figma annotations

The annotations on the Homepage page of the Figma file, as of December 23, 2026, lightly edited for clarity. Each title links to its layer. For full detail and exact values, use [SPEC.md](SPEC.md).

## Homepage, desktop

### [Homepage frame](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291)

- On viewports from 1100px to 1400px wide, body text (Body XL and Body LG) is 16px. Headings keep their size.

### [Navigation](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-292)

- Links to sections of this page scroll smoothly to the section, stopping right below the navigation bar. 1200ms, ease-in-out cubic, shorter for short distances. Any scroll or touch from the user cancels it. Same behaviour in the mobile menu.

### [Hero, deploying](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11445) and [Hero, live](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11598)

- The hero does not change with scroll. It scrolls away with the page.
- The word after "Deploy your" rotates between "app.", "agent." and "SaaS.", then starts again. Each word stays 2000ms and the change takes 800ms: the letters shuffle through random letters and settle into the next word from left to right. Nothing around the word moves. With reduced motion it stays on "app."
- The card changes by itself, once: the five steps complete 520ms apart, 600ms pause, 700ms change to the "Live" card. It stays on "Live" and does not loop.
- The card keeps its centre. The panel, the stone photo and the lime block do not move.
- With reduced motion, show the "Live" card from the start.

### [Statement text](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10407)

- The text fills word by word as the user scrolls. Scroll distance: 1400px.
- The section stays pinned while the text fills, then the page continues with a regular scroll.

### [Stats numbers](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-1219)

- Add a count-up animation to these stats.

### [Use case tabs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-138)

- Content for the tabs: [Use cases tabs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=20-9377)

### [How it works copy](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-465)

- This section contains a second hijack.

### [Accordion](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-471)

- The accordion is sticky at 40px from the navigation bar as the user scrolls the section.
- On desktop, it goes over each state after scrolling 700px. An item only changes 100px after its edge, and stays open for at least 500ms, so a fast scroll does not flash through the items. The user can also open and close items on click. Only one item is open at a time.
- On mobile, it is a regular accordion, with the content and image expanding as the user opens and closes the items.

### [How it works visual](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-706)

- Width: 50vw minus the section padding. Height: 100vh minus the navigation bar height.

### [Agent flow](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-710)

- UI content for each accordion item: [How it works screens](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11163)
- On each accordion image item, animate the UI with a stagger fade-in, and emulate the processing steps.

### [Agent selector](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10563)

- Opens a dropdown with Claude, Codex and Gemini CLI. The command on the right changes with the selected agent. Content: [Migration and agent content](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=29-3576)

### [Copy button](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10569)

- Copies to the clipboard.

### [Migration tabs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-807)

- Content for the Railway and Cloudflare tabs: [Migration and agent content](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=29-3576)
- The terminal lines appear one by one each time a tab is selected.

### [FAQ questions](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-1029)

- Content: [FAQs content](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11235)
- Only one item is open at a time.

### [Get Started, and the other primary buttons](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=13-792)

- Open the app URL.

## Homepage, tablet and mobile

### [Hero visual, tablet](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-1408) and [mobile](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-2190)

- Same card animation as desktop, played once. The panel is not pinned and does not change with scroll.
