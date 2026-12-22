# Team and Contact pages

Both pages share the navigation, the footer, the tokens and the light and dark themes with the homepage. They have no scroll-driven animation. The homepage has [its own spec](SPEC.md).

## Team

Figma: [desktop](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-331), [tablet](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-613), [mobile](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-884). Only the light theme is drawn. For dark, switch the color tokens.

- **Intro:** eyebrow "Team", one H1 "The people keeping your apps running." with the marker highlight behind "running." (behind "apps running." on mobile), and a short paragraph. On desktop the paragraph sits to the right, aligned to the bottom of the headline. On tablet and mobile it goes below.
- **Cards:** a 200 × 200px photo with radius `md`, then name, role, bio, studies, and links to X and LinkedIn. The gap between photo and text is 20px.

| | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Card grid | Up to 3 columns in the 1240px container | 2 columns | 1 column, 80px between cards |
| Intro padding, top and bottom | 120px and 80px | 64px and 64px | 48px and 48px |
| Space below the cards | 160px | 112px | 80px |

Take names, bios and photos from Figma. Render the cards from a list, so people can be added without a layout change.

## Contact

Figma: [desktop](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-1156), [tablet](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-1317), [mobile](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-1466), [desktop dark](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-7781), [tablet dark](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-7940), [mobile dark](https://www.figma.com/design/5oVBqq42aFSiMTqAfU4Mu0/Untitled?node-id=15-8087).

Images: [desktop](images/contact/desktop-light.jpg), [desktop dark](images/contact/desktop-dark.jpg), [tablet](images/contact/tablet-light.jpg), [mobile](images/contact/mobile-light.jpg), [form states](images/contact/form-states.jpg), [field states](images/contact/form-fields.jpg).

**Layout**

- Desktop has two halves. The copy is on the left, with the contact links at the bottom of the column. The blue panel is on the right, 50vw minus the 12px margin, with the form centred in it.
- On tablet and mobile the copy comes first, then the contact links, then the panel at full width minus the panel margin.
- The form card is 520px wide with 32px padding. On mobile it fills the panel minus 12px on each side, with 24px padding at the top and bottom and 20px at the sides.
- The panel uses the same blue texture, stone photo and lime block as the homepage hero. They are decorative, so hide them from screen readers.

**Copy**

- Eyebrow "Contact us". H1 "Tell us what you are building." with the highlight behind "building."
- "Ask about plans, moving from another host, or how the agent works."
- Links: Email, hello@terminum.ai (copy button). Common questions, "Read the FAQ" (homepage FAQ). Technical help, "Open the docs".

**Form**

| Field | Type | Required | Placeholder | Error message |
| --- | --- | --- | --- | --- |
| Name | Text | Yes | Your name | Enter your name. |
| Email | Email | Yes | name@company.com | Enter a valid email address. |
| Topic | Select | No | Choose a topic | |
| Message | Textarea | Yes | What are you building, and where does it run today? | Write a short message. |

- Topic options, to be confirmed: Sales, Support, Migration, Security, Other.
- Validate on submit. After the first submit, validate each field again as it changes.
- When submit fails validation, move focus to the first field with an error. Link each message to its field with `aria-describedby` and set `aria-invalid`.
- While sending, disable the button and keep its size. If sending fails, keep what the user typed and show an error above the button. This state is not designed.
- On success the card changes to "Message sent", "Thanks for writing. We will reply to the email address you gave us." and a "Send another message" button. Move focus to the title.
- Below the button: "By sending this form you agree to our Privacy Policy."
- Protect the form from spam on the server. Where messages are sent is still open.
