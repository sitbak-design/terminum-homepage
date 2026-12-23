# Terminum homepage: build spec

December 22, 2026

Rebuild the Terminum homepage so that it looks like the Figma file and moves like the demo. Every distance, duration and easing below is the value the demo runs today; scroll values may still be tuned.

## Sources and rules

| Source | Use it for |
| --- | --- |
| [Figma file](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=12-291) | Layout, components, variables, copy. Read the annotations on the frames. |
| [Demo](../demo) | Motion, responsive behaviour, interaction. Plain HTML, CSS and JavaScript, no libraries. |
| [Components and type](COMPONENTS.md), [tokens](../tokens/tokens.css) | Component variants, text styles, token values. |
| [Team and Contact](PAGES.md) | The other two pages. |
| [Motion values](../demo/motion.config.js) | Every distance, duration and easing in one file. |
| [Figma annotations](FIGMA-ANNOTATIONS.md) | The annotations as text, with a link to each layer. |

Content that is not in the main layout sits in separate Figma sections:

- [Hero, deploying](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11445) and [Hero, live](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=43-11598). These two frames replace the hero in the main layout.
- [Use case tabs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=20-9377)
- [How it works, accordion and UI screens](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=19-7200)
- [FAQs](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=21-11235)
- [Migration tabs and agent commands](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=29-3576)

Rules when sources differ:

1. Motion and behaviour: this spec, then the demo.
2. Look and copy: the Desktop / Light frame in Figma.
3. The tablet and mobile frames show an older content order in two places. Follow desktop there (see Tablet and mobile).
4. Do not ship `tuner.js`, `tuner.css` or the “Tune motion” button. They are review tools.

## Layout and tokens

The page has three layouts. The navigation bar is sticky on all of them, and one “stage” is the visible height below it: `100svh − navigation height`.

|  | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Width | 1200px and up | 768 to 1199px | below 768px |
| Figma frame | 1600 | 834 | 390 |
| Navigation height | 72px | 72px | 64px |
| Blue panel margin | 12px | 12px | 8px |
| Page margin | 52px | 40px | 20px |
| Content width, max | 1240px | 754px | 350px |
| H1 | 46 to 60px, 3.75vw | 52px | 40px |
| H2 | 50 to 68px, 4.25vw | 54px | 40px |
| H3 | 48px | 40px | 32px |
| Stat number | 72px | 60px | 56px |

- From 1100 to 1400px wide, large body copy (Body XL and Body LG) is 16px. Outside that range it is 20px and 18px on desktop, 18px on tablet and 17px on mobile. Headings use Manrope, UI text uses Geist, labels and code use DM Mono. All three are self-hosted in `fonts/`.
- Use the CSS variables in [tokens.css](../tokens/tokens.css), which carry the Figma names: `color/bg/page` is `--color-bg-page`. The demo's own CSS uses shorter names.
- Navigation links collapse into a full-screen menu on tablet and mobile. Mobile also shortens “Register Today” to “Register” and moves “Log in” into the menu.
- The logo is one component for light and dark: blue outline, white computer, wordmark in the text colour. The outline is `#0000FD` in light and `#2E2EFF` in dark.

Page order: hero, stats, statement, integrations, use cases, how it works, first deployment in 3 steps, migration, quote, pricing, FAQ, footer. Confirm spacing against the Desktop / Light frame.

## Motion foundations

Scroll animations are a direct function of scroll position, so they run in both directions and stop where the user stops. Never intercept or block the scroll: the “hijack” is `position: sticky` inside a tall container.

1. Keep all values in one config file, as in `motion.config.js`.
2. Run one `requestAnimationFrame` loop that reads `scrollY`.
3. Smooth the position before using it: `pos += (scrollY − pos) × (1 − e^(−dt / 90))`, with `dt` in milliseconds.
4. Turn position into progress: `progress = clamp((pos − start) / length, 0, 1)`, then apply the easing.
5. Measure positions again on resize, on content height change and after fonts load.

| Setting | Config key | Value |
| --- | --- | --- |
| Scroll smoothing | `smoothing` | 90ms |
| Headline word stays | `wordHold` | 2000ms |
| Headline word shuffle | `wordMove`, `wordGlyph` | 800ms, a new random letter every 50ms |
| Deployment step in the hero card | `introStep` | 520ms each |
| Pause before the card changes | `cardReady` | 600ms |
| Card changes to Live | `cardMove` | 700ms, `cubic-bezier(.65, 0, .35, 1)` |
| Statement fill | `statementScroll` | 1400px, linear |
| Accordion item | `accordionStep` | 700px each, plus a 100px buffer (accordionBuffer) and a 500ms minimum time (accordionDwell) |
| Processing chip | `flowStep` | 420ms each |
| Stagger between items in a UI panel | `flowStagger` | 90ms × 1.5 |
| Fade in | `flowFade` | 450ms |
| Stats count up | `countUp` | 1400ms, easeOutCubic |

```js
easeOutCubic   = t => 1 - (1 - t) ** 3
easeInOutCubic = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
```

## Hero

The hero does not react to scroll. It is a normal section that scrolls away with the page. It has two motions that run by themselves. The last word of the first headline sentence rotates in a loop. The deployment card changes from “Deploying” to “Live” once and does not loop.

### Layout

- Desktop has two equal columns: copy on the left, blue panel on the right. The panel is 50vw minus the 12px margin. The section is at least one stage tall, up to 920px, and grows if the copy needs more room.
- The headline is “Deploy your app. Our agent keeps it running”, with the highlight behind “running”. The word “app.” rotates, as described below. On desktop it is at most 11.4em wide, so “running” sits on its own line at 1600px.
- The agent command box now sits in the hero, below the buttons. It is no longer in “Your first deployment”.
- The stone photo and the lime block stay in place.

### Rotating headline word

- The word after “Deploy your” rotates between “app.”, “agent.” and “SaaS.”, then starts again. The full stop belongs to the word. “Our agent keeps it running” never changes.
- Each word stays for 2000ms, then its letters shuffle into the next word in 800ms. Every letter that is shuffling shows a new random letter every 50ms. There is no slide and no fade.
- The letters start and settle from left to right. Letter `c` starts at `c / longer length × 0.3` of the time and settles at `0.4 + 0.6 × c / new length`. When the next word is shorter, the extra letters disappear 0.3 after they start.
- Use only `bcdghnpqsvxz` as random letters. The first one is a capital only when the next word starts with a capital (“SaaS.”).
- Nothing around the word moves. Hidden copies of the three words reserve the width of the longest one, and the visible word sits on top. “your” and the word stay on the same line.
- Do not start a new change while the browser tab is hidden.
- Screen readers get one fixed sentence: “Deploy your SaaS, app or agent. Our agent keeps it running”. With reduced motion the word stays on “app.”

### Card animation

Start it the first time 25% of the panel is visible.

1. The card shows five steps. Each one turns from spinner to green check, 520ms apart. The first check appears after about 730ms.
2. When the last step is checked, wait 600ms.
3. The card changes to “Live” in 700ms.
4. The “Live” card stays. It does not go back or play again until the page is reloaded.

### Card change

- The card keeps its centre and changes from 472 × 356 to 434 × 470.
- The steps and the “Deploying” tag fade out in the first 40% of the change. The publish summary and the “Live” tag fade in between 30% and 80%.
- When the panel is too small for the card, scale the whole card down as one piece.

## Stats and statement

- **Stats:** each number counts up from 0 once, when 60% of it is visible. It lasts 1400ms, and on desktop each stat starts 120ms after the previous one.
- **Statement:** the section is `stage + 1400px` tall and its text is pinned in the vertical centre. Words change from `text/ghost` to `text/primary` one after another, linear with scroll. The section releases when the last word is full.

## Interactive sections

### Navigation links

- Links to a section of the page scroll smoothly and stop with the section right below the navigation bar. This applies to the desktop navigation, the mobile menu, the logo and the “Use Cases” button in the hero.
- The scroll takes up to 1200ms with easeInOutCubic (`navScroll`, `navEase`): `1200 × min(1, 0.4 + distance / 4000)`.
- Measure the target on every frame, so a layout change on the way does not cause a wrong landing.
- A wheel, touch, click or key press from the user cancels it at once. With reduced motion it jumps directly.
- “Why Terminum” goes to the stats, “Use Cases”, “How it works”, “Pricing” and “FAQ” to their sections.

### Use cases

- Four tabs: SaaS, Apps, Agents, Websites. A tab changes the app image, the deployment panel, the headline, the copy, the tags and the button label.
- The active tab background slides to the new tab.
- The three deployment steps appear 450ms apart. Each spinner turns into a check 350ms after it appears.
- The section keeps the height of its tallest tab, so the page does not jump.

### How it works, desktop

- The blue visual is 50vw minus the margin and one stage tall, sticky under the navigation bar.
- The accordion is sticky 40px below the navigation bar. It advances one item every 700px, 2800px in total. An item changes only once the scroll is 100px past its edge, in either direction, and stays open for at least 500ms. After a fast flick, go straight to the item that matches the scroll position.
- A click on an item opens it and scrolls to that item’s position, so scroll and state always agree. A click on the open item closes it. Only one item is open at a time.
- Items open and close by animating `grid-template-rows` from `0fr` to `1fr`, 500ms, `cubic-bezier(.65, 0, .35, 1)`.
- The UI in the visual replays every time its item opens, in this order:
  1. The top line draws.
  2. Each processing chip spins for 420ms, then shows its result icon.
  3. The panel fades in, followed by its content, staggered.
  4. The bottom line draws and the last chip appears.

### Everything else

| Element | Behaviour |
| --- | --- |
| Agent selector | Dropdown with Claude, Codex and Gemini CLI. The command changes with the selection. It sits in the hero. |
| Copy buttons | Copy the command or the email address and confirm with a short message. |
| Migration tabs | Vercel, Railway, Cloudflare. Terminal lines appear one by one, 380ms apart, on each selection. |
| FAQ | One item open at a time. A click on the open item closes it. |
| Deploy, Register, Get Started, Log in and plan buttons | Open `https://app.terminum.ai`. |

## Tablet and mobile

- The hero stacks: copy first, then the blue panel. The hero is not pinned. The panel is 620px tall on tablet and 420px on mobile, and plays the same card animation.
- The statement pins and fills the same way as on desktop.
- How it works is a regular accordion with no pinning. Each item contains its own copy and its own UI visual, which plays when the item opens. The first item is open on load.

Where the Figma tablet and mobile frames differ from desktop, follow desktop:

- The stats sit below the blue panel, not inside it.
- “Your first deployment” has no “from Your Dashboard / with Your Agent” tabs. It has the three steps only. The agent command is in the hero.

## Dark mode, accessibility and performance

**Dark mode**

- The footer toggle switches it by changing one attribute on the root element. The page starts in light mode.
- Use the Dark values of the Figma variables. Accent text turns lime, and the headline highlight turns blue.
- The app screenshots, the how-it-works panels and the Pro plan stay light.

**Accessibility**

- With `prefers-reduced-motion`, the headline word stays on “app.”, the hero card shows “Live” and does not change, the statement is already full, the stats show their final value, and timed sequences finish at once.
- Tabs use `role="tab"` with arrow keys. Accordion buttons set `aria-expanded`. Every control shows a visible focus ring.
- The hero panel is an illustration. Give it one text description and hide its content from screen readers.
- The statement is read as one sentence by screen readers, not word by word.

**Performance**

- Animate `transform` and `opacity`. The one exception is the hero card, which changes width and height.
- Use `svh` for stage height so mobile browser bars do not cause jumps.
- No parent of a sticky element may have `overflow: hidden`. Use `overflow-x: clip` on the body.

## Content to confirm before launch

The demo and Figma contain copy and numbers that the client has not confirmed.

- [ ] Security intro: “We scan every live commit for vulnerable packages and leaked secrets, and re-check your dependencies daily.”
- [ ] Deployment steps in the Apps, Agents and Websites tabs, which are example stories.
- [ ] Railway and Cloudflare terminal output, which uses example numbers.
- [ ] The Codex and Gemini CLI commands, tested against the live MCP server.
- [ ] “Start for free” in Pricing, because the plans show no free tier.
- [ ] The customer quote, which is a placeholder.
- [ ] Destinations for Blog, Team, Contact, Docs, the social links and the legal pages.

## Acceptance checklist

Test at 1600 × 900, 1280 × 720, 834 × 1112 and 390 × 844, in light and dark.

- [ ] The hero scrolls away like any other section and does not change with scroll.
- [ ] The headline word rotates between “app.”, “agent.” and “SaaS.”, and the headline keeps its height and line breaks at every size.
- [ ] The card goes from “Deploying” to “Live” on its own, once, and stays on “Live”.
- [ ] The card centre does not move while its size changes.
- [ ] The agent command box is in the hero and works for Claude, Codex and Gemini CLI.
- [ ] The statement is empty when it pins and full when it releases.
- [ ] Scrolling down, the accordion changes at 800, 1500 and 2200px. Scrolling up, it changes at 2000, 1300 and 600px. A fast flick never flashes through the items, and a click never leaves it out of step with the scroll.
- [ ] On tablet and mobile neither the hero nor the accordion pins.
- [ ] There is no horizontal scroll at any width.
- [ ] With reduced motion on, all content is reachable and readable.
- [ ] The tuning panel is not in the production build.
