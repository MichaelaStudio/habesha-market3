# HabeshaMarket — Roasted Origin & Craft

A client-side React e-commerce storefront showcasing Ethiopian heritage goods—including handwoven traditional clothing (*Kemis*), regional cuisine, specialty highland coffee (*Buna*), and traditional honey wine (*Tej*).

Built with **React 18**, **Vite 6**, and **Tailwind CSS 3**, the application focuses on browsing, discovery, and a complete simulated shopping flow powered entirely by browser `localStorage`.

---

## Project Overview

HabeshaMarket presents a curated static catalog of **16 products** across **4 categories** (`Cloth`, `Food`, `Coffee`, and `Tej`), paired with cultural origin stories, multi-image galleries, currency switching, and a simulated checkout experience.

| Category | Products | Highlights |
| --- | :---: | --- |
| **Cloth** | 8 | Traditional handwoven Habesha *Kemis* and kaftans with regional origins and sizes |
| **Food** | 6 | Classic Ethiopian dishes (Doro Wat, Tibs, Shiro, Gomen, Kitfo, Beyaynetu) |
| **Coffee** | 1 | Yirgacheffe Grade 1 Coffee / Buna (whole bean and ground options) |
| **Tej** | 1 | Traditional Ethiopian honey wine (750 ml bottle, includes alcohol responsibility notice) |

> **Scope note:** This is a frontend-only demonstration project. There is **no backend server, database, or live payment gateway**; all user data and orders remain in the user's browser.

---

## Main Features

### Catalog Discovery & Shopping Experience
- **Multi-Page State Navigation:** Switches smoothly between `Home`, `Products`, `About`, `Orders`, `SignIn`, and `Register` views in React state (without React Router) and auto-scrolls to the top on navigation.
- **Home Showcase:** Includes a hero banner, category cards, featured picks, brand heritage story, image collage, top-rated items, full collection grid, and customer testimonials.
- **Search, Filter & Sort:** Filter products by category (`All`, `Cloth`, `Food`, `Coffee`, `Tej`), search live by name, category, origin, or story from the navbar, and sort by *Featured*, *Price (Low to High / High to Low)*, *Top Rated*, or *Name (A–Z)*.
- **Product Cards & Quick View Modal:** Multi-image thumbnail galleries, regional origin labels, star ratings, cultural stories, size/variant selectors, quantity controls, wishlist toggle, and Wikimedia Commons photo attribution credits where applicable.

### Cart, Wishlist & Simulated Checkout
- **Shopping Bag Drawer (`CartDrawer`):** Add/remove items (tracked by product ID and selected size), adjust quantities, see a **free-delivery progress bar** (`ETB 5,000` threshold; otherwise `ETB 200` delivery fee), and calculate **15% VAT** automatically.
- **Wishlist Drawer (`WishlistDrawer`):** Save or remove favorite products and add them directly to the shopping bag.
- **3-Step Test Checkout (`CheckoutModal`):**
  1. **Delivery:** Full name, phone validation, 9 Ethiopian cities dropdown, and sub-city/kebele/landmark.
  2. **Payment:** Choose among CBE Mobile Banking, Telebirr, Chapa, PayPal, Visa/Mastercard, or Cash on Delivery, with a copyable merchant code (`HM-2026`) and a dynamically generated QR code image.
  3. **Receipt:** Generates a demo order ID (`HM-2026-XXXX`), saves the order locally, clears the cart, pushes a notification, and supports printing via `window.print()`.
- **Orders History (`OrdersPage`):** Displays saved local test orders with items, totals, delivery details, payment method, merchant code, status, and print support.

### Account, Preferences & UI Feedback
- **Local Sign In & Registration (`SignInPage`):** Client-side forms with inline validation, password visibility toggle, Ethiopian city selector, and a searchable world country dial-code picker (`src/data/countries.js`).
- **Dark / Light Theme Toggle:** Class-based dark mode powered by Tailwind CSS (dark mode enabled by default).
- **Currency Switcher:** Toggle prices between **ETB** (default) and **USD** using a fixed conversion constant (`ETB_TO_USD = 0.0078` in `src/data/products.js`).
- **Notifications & Toasts:** Slide-over notifications drawer with unread counter and "All read" action (seeded with 3 default items and updated on test orders), plus auto-dismissing toast alerts (3.5s).
- **Responsive Layout:** Sticky navbar with mobile drawer menu, floating scroll-to-top button (appears past `400px`), and custom SVG brand emblem (`Logo.jsx`).

---

## Technologies Used

### Core Dependencies & Build Tools
From `package.json`:

| Tool / Library | Version | Purpose |
| --- | --- | --- |
| **React** / **React DOM** | `^18.3.1` | UI component library and rendering |
| **Vite** | `^6.0.0` | Development server and production bundler |
| **@vitejs/plugin-react** | `^4.7.0` | React integration for Vite |
| **Tailwind CSS** | `^3.4.19` | Utility-first styling, custom palette, and class-based dark mode |
| **PostCSS** / **Autoprefixer** | `^8.5.1` / `^10.4.21` | CSS processing and vendor prefixing |
| **lucide-react** | `^0.456.0` | Icon library |

### Browser APIs & External Resources
- **Browser APIs:** `localStorage` (persistence), `navigator.clipboard` (copy merchant code), and `window.print()` (printable receipts/orders).
- **Google Fonts:** Loads the `Inter` font family in `index.html`.
- **QR Code Generation:** Requests checkout QR code images from `https://api.qrserver.com/v1/create-qr-code/` (requires an internet connection).

---

## Project Structure

```text
habesha-market3/
├── public/
│   ├── payment-logos/          # cbe.png, chapa.png, paypal.png, telebirr.png
│   ├── product/                # Existing placeholder folder (.gitkeep and README.md)
│   ├── product-photo/          # 44 product, hero, and Wikimedia Commons photos (.jpg)
│   ├── coffee-ceremony.png     # Image used on the About page
│   ├── favicon.svg             # Favicon referenced in index.html
│   ├── habesha-market-mark.png # Brand mark displayed in the Navbar
│   └── icons.svg               # Unused Vite template asset
├── src/
│   ├── assets/                 # Unused Vite template assets (hero.png, typescript.svg, vite.svg)
│   ├── components/
│   │   ├── CartDrawer.jsx      # Slide-over shopping bag, VAT, free-delivery progress
│   │   ├── CheckoutModal.jsx   # 3-step demo checkout, QR code, merchant code, receipt
│   │   ├── Footer.jsx          # Brand details, shop/company/contact links, newsletter UI
│   │   ├── Logo.jsx            # Custom SVG HabeshaMarket emblem
│   │   ├── Navbar.jsx          # Sticky header, search bar, toggles, mobile menu
│   │   ├── NotifDrawer.jsx     # Notifications drawer with unread badge & mark-all-read
│   │   ├── ProductCard.jsx     # Product card with thumbnail switcher and quick actions
│   │   ├── QuickViewModal.jsx  # Product detail modal, gallery, story, sizes, photo credits
│   │   ├── ScrollToTop.jsx     # Floating scroll-to-top button
│   │   ├── StarRating.jsx      # 5-star rating display with review count
│   │   ├── TibebDivider.jsx    # Thin decorative section divider
│   │   ├── Toast.jsx           # Auto-dismissing toast notification container
│   │   └── WishlistDrawer.jsx  # Slide-over saved items drawer
│   ├── data/
│   │   ├── countries.js        # World country dial codes (Ethiopia listed first)
│   │   └── products.js         # 16-item product catalog, categories, cities, ETB_TO_USD rate
│   ├── pages/
│   │   ├── AboutPage.jsx       # Craft pillars, Ethiopian coffee history, cooperatives
│   │   ├── HomePage.jsx        # Hero, categories, featured/top-rated/all grids, testimonials
│   │   ├── OrdersPage.jsx      # Saved local test orders history with print support
│   │   ├── ProductsPage.jsx    # Category filters, sorting, and search results grid
│   │   └── SignInPage.jsx      # Sign-in and registration forms (localStorage auth)
│   ├── App.jsx                 # Root state, navigation, persistence, drawers, and modals
│   ├── index.css               # Tailwind directives and custom utility/component classes
│   ├── main.jsx                # React application entry point
│   └── style.css               # Unused Vite template stylesheet
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Installation Instructions

### Prerequisites
- **Node.js** and **npm** installed on your machine. (No specific `engines` constraint is declared in `package.json`.)

### Setup Steps
1. Clone the repository and enter the project directory:
   ```bash
   git clone <repository-url>
   cd habesha-market3
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

No `.env` file, database, or backend service is required.

---

## How to Run the Project

The following npm scripts are defined in `package.json`:

- **Start the local development server:**
  ```bash
  npm run dev
  ```
  Open the local URL printed by Vite in your browser.

- **Build for production:**
  ```bash
  npm run build
  ```
  Outputs the optimized static bundle to `dist/`.

- **Preview the production build locally:**
  ```bash
  npm run preview
  ```

---

## Important Notes & Limitations

### Demo Authentication
- User registration and sign-in store account records directly in browser `localStorage` under `hm_accounts` and the active session under `hm_user`.
- Passwords are stored in **plain text** in `localStorage`. This is strictly for local coursework/demo purposes and **must not** be used for real user credentials or production deployments.

### Test Checkout & Persistence
- Checkout displays the notice: *"Test checkout - payment is not processed."*
- Selecting a payment provider, copying merchant code `HM-2026`, or scanning the generated QR code **does not process real payments**.
- Clearing browser storage resets all saved state:
  - `hm_dark` — Dark/light theme preference
  - `hm_curr` — Selected currency (`ETB` or `USD`)
  - `hm_cart` — Shopping bag items
  - `hm_wish` — Wishlist items
  - `hm_notifs` — Notifications list
  - `hm_orders` — Saved demo orders
  - `hm_accounts` & `hm_user` — Demo accounts and signed-in user

### Static / Placeholder Elements
- Newsletter email inputs on the Home page and Footer do not have submit handlers or a backend service.
- Social media icon buttons (Instagram, Facebook, Twitter) and footer policy links (`Privacy Policy`, `Terms of Service`, `Shipping Policy`) are currently static UI placeholders.
- Currency conversion uses a fixed static rate (`ETB_TO_USD = 0.0078`), not live exchange rates.

### Image Attribution
- Selected product and hero photos in `public/product-photo/` originate from Wikimedia Commons. Full titles, authors, licenses, and source links are stored in `src/data/products.js` and displayed inside the **Quick View** modal.

---

## Contributors

- **[Michaela Masresha]** — Fronted Development
- **[Mihret Bezabih]** — will be updated
- **[Smarawit Solomon]** — Documentation (`README.md`)
- **[Tamrat Wale]** —will be updated
- **[Tadiwos Dosegnaw]** — will be updated 
