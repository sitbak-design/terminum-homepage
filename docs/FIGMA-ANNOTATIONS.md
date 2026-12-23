# Figma annotations

The annotations on the Homepage page of the Figma file, as of December 22, 2026, lightly edited for clarity. Each title links to its layer. For full detail and exact values, use [SPEC.md](SPEC.md).

## Homepage, desktop

### [Homepage frame](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291)

- On viewports from 1100px to 1400px wide, body text (Body XL and Body LG) is 16px. Headings keep their size.

### [Navigation](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-292)

- Links to sections of this page scroll smoothly to the section, stopping right below the navigation bar. 1200ms, ease-in-out cubic, shorter for short distances. Any scroll or touch from the user cancels it. Same behaviour in the mobile menu.

### [Hero headline](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-324)

- The last word rotates between "SaaS.", "App." and "Agent.", then starts again. Each word stays 2000ms and the change takes 800ms: the letters shuffle through random letters and settle into the next word from left to right.
- Keep the space of the longest word so nothing moves. With reduced motion it stays on "SaaS."
- Same behaviour on tablet and mobile.

### [Hero visual](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-427)

- This component transforms as the user scrolls. The animation gives the impression of a screen hijack.
- The entire transition lasts 2800px of scroll: hold on intro 200px, transition to deployment ready 500px, hold 700px, transition to deployment failed 500px, hold 900px.
- Easing: ease-in-out cubic on the first transition, ease-out cubic on the second. The user can stop at any point and scroll back; the animation follows the scroll in both directions.
- Details: [Hero stages](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11162)

### [Statement](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-1219)

- Once the section above completes the hijack animation, this section passes over it with the rest of the page content, and regular scroll continues.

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

### [Hero visual, tablet](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-1408)

- Same concept as desktop. When this blue section reaches the navigation bar, it is pinned to the top and plays the same 3 moments as the user scrolls: intro, deployment ready, deployment failed.
- It grows to 100vh minus the navigation bar while pinned. Total scroll: 2800px, same breakdown as desktop.
- The hero text above scrolls away normally.
- Details: [Hero stages](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11162)

### [Hero visual, mobile](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-2190)

- Same concept as desktop. When this blue section reaches the navigation bar, it is pinned to the top and plays the same 3 moments as the user scrolls: intro, deployment ready, deployment failed.
- It grows to 100vh minus the navigation bar while pinned. Total scroll: 2800px, same breakdown as desktop.
- The hero text above scrolls away normally.
- Details: [Hero stages](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11162)

## Hero stages

### [Hero visual, step 1](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-9673)

- This frame occupies 50% of the viewport width, minus the hero section padding. Height: 100vh minus the navigation bar.

### [Deployment card, step 1](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-9678)

- Every step changes from the spinner to the check icon. Hold on the last step with the spinner until the user starts to scroll.
- The card is centred in the panel and keeps its centre during the entire animation.

### [Panel](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-9779)

- The container extends towards the left, covering the content of the hero and revealing the "Your deployment is ready" text.

### [Deployment card, step 2](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10361)

- As the user starts scrolling, the card transforms into this layout. It keeps its position and changes its height from the centre.

### ["or is it?"](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10072)

- Fades in without displacing the large headline.

### [Blueprint cards](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10073)

- All blueprint cards slide from behind the main card to their final position with an easing acceleration.

### [Status tag](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10315)

- Changes from its previous state with a crossfade.

### [Card icon](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-10320)

- Changes with a crossfade.
