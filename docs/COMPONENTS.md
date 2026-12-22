# Components and type

The shared components and text styles in the Figma file. Token values are in [tokens.css](../tokens/tokens.css) and [tokens.json](../tokens/tokens.json).

Build each component once, with its variants as props. Use token names, never raw values. All text comes from props.

## Components

| Component | Variants and props | Build notes |
| --- | --- | --- |
| [Button](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-218) | Style: Primary, Secondary, Inverse. Size: MD, LG. Label, show arrow | MD is 40px tall, padding 8 × 14. LG is 48px tall, padding 14 × 22, for forms, plan cards and full-width actions. Radius `md`, Label/Button. In a fixed-width MD button the label and the arrow sit at opposite ends. |
| [Tag](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-227) | Tone: Brand, Neutral, Success, Danger. Label | Padding 2 × 8, radius `sm`. |
| [Segment](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-232) | State: Active, Inactive. Label | One option of a segmented control. Place 2 to 4 in a `color/bg/control` track with the Inset/Control effect. The active background slides between options. |
| [FAQ item](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-247) | State: Open, Closed. Question, answer | Padding 24px top and bottom, bottom border `color/border/default`. Plus icon when closed, minus when open. |
| [Accordion item](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=8-128) | State: Open, Closed. Icon, title, body, check rows, button | Bottom border `color/border/strong`, 24px between the 32px icon and the text. |
| [Check row](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-260) | Title (optional), body | Pixel check icon, 16px gap, bottom border. |
| [Step](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-254) | Number, title, body | Number in `color/text/accent`. |
| [Plan card](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=8-204) | Style: Default, Featured. Name, price, period, credit, description, 4 features | Padding 28px, radius `xl`. Featured has the light gradient and the "Recommended" tag, and keeps its light look in dark mode. |
| [Stat](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=9-299) | Layout: Row, Stacked. Number, caption | On desktop the number and caption sit side by side. On tablet they stack. |
| [Form field](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-337) | Type: Input, Select, Textarea. State: Default, Focus, Error. Label, value, helper | Control is 50px tall, textarea 144px. 1px `color/border/strong`; focus 2px `color/border/focus`; error 2px `color/border/danger` with an icon and a message below. Keep the outer size fixed when the border grows. |
| [Contact form](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=14-702) | State: Default, Error, Success | See [PAGES.md](PAGES.md#contact). |
| [Team card](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=14-352) | Photo, name, role, bio, studies, social links | See [PAGES.md](PAGES.md#team). |
| [Navigation](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=8-309) | Breakpoint: Desktop, Tablet, Mobile. Menu: Closed, Open | Sticky. The current page link uses `color/text/primary`. |
| [Footer](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=8-493) | Breakpoint: Desktop, Tablet, Mobile | Same on all pages. |
| [Theme toggle](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=14-351) | Theme: Light, Dark | In the footer. Use `role="switch"`. |
| [Logo](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=7-154) | One version for light and dark | Blue outline, white computer, wordmark in `color/text/primary`. |

Hover states are not designed. Keep them subtle, and give every interactive element a visible focus ring with `color/border/focus`.

## Text styles

Sizes are desktop / tablet / mobile. Hero, H1 and Display scale down on desktop below 1600px, as set in `tokens.css`.

| Style | Font and weight | Size, px | Line height | Letter spacing |
| --- | --- | --- | --- | --- |
| Heading/Display | Manrope 700 | 76 / 60 / 44 | 108% | -4% |
| Heading/H1 | Manrope 700 | 68 / 54 / 40 | 108% | -4% |
| Heading/Statement | Manrope 700 | 68 / 54 / 40 | 118% | -4% |
| Heading/Hero | Manrope 700 | 60 / 52 / 40 | 108% | -4% |
| Heading/H2 | Manrope 700 | 48 / 40 / 32 | 108% | -4% |
| Heading/H3 | Manrope 700 | 40 / 34 / 28 | 108% | -4% |
| Heading/Quote | Manrope 700 | 27 / 24 / 22 | 120% | 0% |
| Heading/Price | Manrope 600 | 40 / 34 / 28 | 110% | -4% |
| Heading/Stat | Geist 500 | 72 / 60 / 56 | 100% | -5% |
| Title/LG | Manrope 600 | 20 / 20 / 18 | 150% | 0% |
| Title/LG Geist | Geist 600 | 20 / 20 / 18 | 112% | -2% |
| Title/MD | Manrope 600 | 18 / 18 / 17 | 150% | 0% |
| Title/MD Geist | Geist 600 | 18 / 18 / 17 | 150% | -2% |
| Body/XL | Manrope 400 | 20 / 18 / 17 | 137% | 0% |
| Body/LG | Geist 400 | 18 / 18 / 17 | 150% | 0% |
| Body/LG Strong | Geist 700 | 18 / 18 / 17 | 150% | 0% |
| Body/LG Manrope | Manrope 500 | 18 / 18 / 17 | 150% | 0% |
| Body/MD | Manrope 400 | 16 / 16 / 16 | 150% | 0% |
| Body/MD Strong | Manrope 700 | 16 / 16 / 16 | 150% | 0% |
| Body/MD Geist | Geist 400 | 16 / 16 / 16 | 150% | -2% |
| Body/SM | Manrope 400 | 14 / 14 / 14 | 150% | 0% |
| Body/SM Geist | Geist 400 | 14 / 14 / 14 | 150% | -2% |
| Label/Nav | Manrope 500 | 14 / 14 / 14 | 137% | 0% |
| Label/Button | Manrope 600 | 13 / 13 / 14 | 137% | 0% |
| Label/Caption | Manrope 600 | 12 / 12 / 12 | 137% | 0% |
| Mono/Eyebrow | DM Mono 500 | 13 / 13 / 12 | 150% | 6% |
| Mono/Label | DM Mono 500 | 12 / 12 / 12 | 150% | 6% |
| Mono/Terminal | DM Mono 400 | 14 / 14 / 14 | 150% | 0% |

Two names differ between Figma and the demo CSS. The demo's `--fs-h1` is Figma's `font/size/hero`, and the demo's `--fs-h2` is Figma's `font/size/h1`. The demo also drops the `color-` prefix, so `--bg-page` there is `--color-bg-page` in `tokens.css`. Use the `tokens.css` names in production.
