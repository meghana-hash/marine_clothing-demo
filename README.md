# Marina — Clothing Storefront

A Next.js storefront for the Marina clothing label, built around the brand's
sand / sky / marine / clay palette. Customers browse the collection and order
straight through a prefilled WhatsApp chat — no cart, no checkout, no backend
required.

---

## 1. Running it locally

You'll need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

To create a production build:

```bash
npm run build
npm run start
```

This project has **zero open dependency vulnerabilities** (`npm audit` reports
0 issues) and uses only `next`, `react`, `react-dom`, and `tailwindcss` — no
extra third-party packages.

---

## 2. Before you show this to anyone

There are two things to set up first — both take less than a minute.

### Set your WhatsApp number

Open `src/lib/whatsapp.js` and replace the placeholder number:

```js
export const WHATSAPP_NUMBER = "919876543210";
```

Use the full number with country code and no spaces, `+`, or dashes
(e.g. a UK number would be `"447911123456"`).

### Set the admin password

Open `src/components/AdminPanel.js` and change:

```js
const ADMIN_PASSWORD = "marina2026";
```

to something only your team knows.

---

## 3. Using the admin panel

The admin panel is hidden from regular visitors. To open it:

1. Click the **"Marina"** wordmark in the top-left corner **5 times in a
   row**, within about 2 seconds.
2. A panel slides in from the right asking for the admin password.
3. Enter the password set in step 2 above.

From there you can:

- **Products tab** — add a new product with a name, price, description, and
  an optional photo (uploaded from your computer). Pick one of the four brand
  accent colors to use as a placeholder background for any product that
  doesn't have a photo yet. Existing products can be removed with one click.
- **Reviews tab** — add a customer name and their review text, or remove an
  existing review.

Changes save automatically to that browser (via `localStorage`) and appear on
the site immediately — no page reload needed. Because this demo has no
backend database, changes are stored per-browser; if you clear your browser
data, or open the site in a different browser, you'll see the original demo
content again. Let us know if you'd like this connected to a real database
or CMS so the whole team can manage it from one place and changes show up
for every visitor.

---

## 4. How ordering works

Every product card has an **"Order on WhatsApp"** button. Tapping it opens a
small panel where the customer picks a size and quantity and can add a note.
Continuing opens WhatsApp (app or web) with a message already filled in,
addressed to the number set in `src/lib/whatsapp.js` — for example:

```
Hi Marina! I'd like to order:
• Product: Estuary Linen Shirt
• Price: ₹2,450
• Size: M
• Quantity: 1
```

The customer just hits send. No payment or account is handled on the site
itself — everything continues in the chat, the same way a small label would
naturally take orders.

---

## 5. Project structure

```
src/
  app/
    layout.js        — fonts (Fraunces + Inter) and page metadata
    globals.css       — color tokens and all animations
    page.js           — assembles the page and holds shared state
  components/
    Header.js         — top nav + hidden 5-click admin trigger
    Hero.js            — opening section with the drifting horizon animation
    ProductGrid.js / ProductCard.js — the shop section
    WhatsAppFeature.js — "how ordering works" section
    Reviews.js          — auto-scrolling review marquee
    Footer.js            — contact band
    OrderModal.js         — size/quantity picker before WhatsApp
    AdminPanel.js          — password-gated content editor
    Reveal.js               — scroll-in animation wrapper
  lib/
    data.js            — starting products/reviews + localStorage persistence
    whatsapp.js         — WhatsApp number + message link builder
    useReveal.js          — scroll-reveal hook
```

---

## 6. Swapping in real product photos

You don't need to touch any code for this — open the admin panel, add a
product, and upload a photo from your computer when prompted. The photo is
stored alongside the rest of that product's details.

If you'd rather set default photos in code (so they show up for every
visitor without needing the admin panel), open `src/lib/data.js` and add an
image path to any entry in `SEED_PRODUCTS`, after placing the image file in
the `public/` folder:

```js
{
  id: "p1",
  name: "Estuary Linen Shirt",
  image: "/estuary-linen-shirt.jpg",
  ...
}
```
