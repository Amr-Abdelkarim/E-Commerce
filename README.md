# FreshCart

A full-featured e-commerce storefront built with React 19 and Vite, covering the whole shopping journey: browsing a paginated product catalog by category, subcategory and brand, adding to cart, saving to a wishlist, writing reviews, checking out with a saved or new shipping address, and tracking orders. It is a single-page application with protected routes, JWT-based authentication, form validation with Zod, and a responsive interface built on Tailwind CSS 4 and HeroUI.

**Status:** active development. The catalog, cart, checkout, wishlist, reviews, orders and authentication flows are implemented and connected to a live REST API.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [How the app is organized](#how-the-app-is-organized)
- [API](#api)
- [Roadmap](#roadmap)
- [Screenshots](#screenshots)
- [License](#license)
- [Author](#author)

---

## Features

### Catalog and discovery

- **Paginated product grid** with 12 products per page, previous and next controls, numbered page buttons, and `keepPreviousData` so the current page stays visible while the next one loads.
- **Product details page** with a cover image and thumbnail gallery, category and brand labels, description, current and original price, average rating with review count, and an add-to-cart button.
- **Categories** landing page and a **category page** that lists its subcategories as filter chips and shows only the subcategories that actually have products in that category.
- **Brands** landing page and a **brand page** with the brand logo, a product count, and every product for that brand.

### Cart and checkout

- **Cart** with quantity controls, per-item removal, clear cart, item count and a live total calculated from the API response.
- **Checkout** with a saved-address picker, a new-address form, an optional "save this address for next time" step, and a postal code field.
- **Two payment paths**: cash on delivery, which creates the order and takes you to your orders, and online payment, which redirects to the payment provider's hosted checkout session.
- **Orders page** listing every order with a short reference, date, total, payment method, paid and delivery status, the items in each order, and the shipping address.

### Account and authentication

- **Sign up**, **sign in** and **sign out**, with the token and user object persisted in `localStorage` so the session survives a refresh.
- **Password reset flow** in three steps: request a code by email, enter the six-digit code in a one-time-code input with a resend option, then set a new password.
- **Route protection**: signed-in users are kept out of the auth pages, and the cart, checkout, wishlist and orders pages redirect guests to the sign-in page.

### Wishlist and reviews

- **Wishlist** with a live counter badge in the navbar, filled hearts on product cards and product pages that stay filled after a refresh, and per-item removal.
- **Reviews** on every product: star rating, text, add, edit and delete for your own review, pagination, and a prompt to sign in for guests.

### Interface

- Responsive layouts from a two-column mobile grid up to a four-column desktop grid, with a sticky navbar and a collapsible mobile menu.
- Loading spinners, empty states and error messages on every data-driven screen.
- Accessible markup: labelled form fields, `aria-label` and `aria-current` on icon buttons and pagination, and decorative SVG marked `aria-hidden`.
- Custom 404 page for unmatched routes.

---

## Tech stack

| Layer | Technology | Version |
| --- | --- | --- |
| UI library | React | ^19.3.1 |
| DOM renderer | React DOM | ^19.3.1 |
| Build tool | Vite | ^8.4.3 |
| React plugin | @vitejs/plugin-react | ^6.3.1 |
| Routing | react-router-dom | ^7.18.7 |
| Server state | @tanstack/react-query | ^5.108.8 |
| HTTP client | axios | ^1.22.0 |
| Styling | tailwindcss + @tailwindcss/vite | ^4.3.5 |
| Component library | @heroui/react + @heroui/styles | ^3.2.9 |
| Forms | react-hook-form | ^7.93.0 |
| Validation | zod + @hookform/resolvers | ^4.6.7 / ^7.0.21 |
| Linting | eslint + eslint-plugin-react-hooks + eslint-plugin-react-refresh | ^10.17.0 / ^7.1.1 / ^0.5.8 |

The project is written in JavaScript (`.jsx`), not TypeScript. Type definitions for React are present as dev dependencies.

---

## Project structure

```text
E-Commerce/
├── README.md
└── front end/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── eslint.config.js
    └── src/
        ├── main.jsx                  # App entry: providers and root render
        ├── App.jsx                   # Router definition and route guards
        ├── index.css                 # Tailwind and HeroUI style imports
        ├── Auth/
        │   ├── Login.jsx
        │   ├── Signup.jsx
        │   ├── ForgotPassword.jsx
        │   ├── VerifyResetCode.jsx
        │   └── ResetPassword.jsx
        ├── Components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── Products.jsx
        │   ├── ProductDetails.jsx
        │   ├── Categories.jsx
        │   ├── SubCategories.jsx
        │   ├── Brands.jsx
        │   ├── BrandDetails.jsx
        │   ├── AddToCartButton.jsx
        │   ├── Cart.jsx
        │   ├── Checkout.jsx
        │   ├── Orders.jsx
        │   ├── Wishlist.jsx
        │   ├── Addresses.jsx
        │   ├── Reviews.jsx
        │   ├── HeartIcon.jsx
        │   └── ErrorPage.jsx
        ├── Context/
        │   ├── login.jsx             # Auth context: token and user name
        │   └── wishlist.jsx          # Wishlist counter shared with the navbar
        ├── Layouts/
        │   ├── MainLayout.jsx        # Navbar + page content + footer
        │   └── AuthLayout.jsx        # Split-screen layout for auth pages
        ├── routs/
        │   └── ProtectMain.jsx       # Guards the private routes
        └── schemas/
            ├── loginSchema.js
            ├── signupSchema.js
            └── addressSchema.js
```

---

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (an LTS release is recommended)
- npm 10+

### Installation

The application lives in the `front end` folder. Because the folder name contains a space, quote it in the shell.

```bash
git clone https://github.com/Amr-Abdelkarim/E-Commerce.git
cd E-Commerce
cd "front end"
npm install
npm run dev
```

Vite prints the local URL (by default `http://localhost:5173`). Open it in a browser. The app starts on the sign-in page; create an account with any email address and a password of at least six characters, then browse the catalog.

### Environment variables

No environment variables are required to run the project today. The API host is written directly in the modules that call it.

<!-- TODO: if you add a .env file, document the variables here in this format: -->
<!-- | VITE_API_BASE_URL | Base URL of the REST API | https://ecommerce.routemisr.com/api | -->

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Produce a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |

---

## How the app is organized

### Routing

Routing uses `createBrowserRouter` from React Router 7, with two top-level layouts.

| Path | Page | Access |
| --- | --- | --- |
| `/login` | Sign in | Guests only |
| `/signup` | Create account | Guests only |
| `/forgot-password` | Request a reset code | Guests only |
| `/verify-code` | Enter the six-digit code | Guests only |
| `/reset-password` | Set a new password | Guests only |
| `/products` | Paginated product grid | Public |
| `/products/:id` | Product details and reviews | Public |
| `/categories` | All categories | Public |
| `/categories/:id` | Category, its subcategories and products | Public |
| `/brands` | All brands | Public |
| `/brands/:id` | Brand and its products | Public |
| `/cart` | Cart | Signed in |
| `/checkout` | Shipping and payment | Signed in |
| `/wishlist` | Wishlist | Signed in |
| `/orders` | Order history | Signed in |
| `*` | Not found page | Public |

`ProtectMain` guards the private routes by checking for a token and redirecting to `/login`. A second guard on the auth layout does the reverse: a signed-in visitor is redirected away from the sign-in, sign-up and password reset pages.

### State and data fetching

- **Server state** is fetched with TanStack Query for the read-heavy catalog screens: products, a single product, categories, subcategories, products per category, brands and products per brand. Each query is keyed by its resource and its parameters, so pagination and detail pages cache independently.
- **User-scoped data** (cart, wishlist, orders, addresses, reviews) is fetched with axios inside `useEffect` and held in local component state, because every request needs the auth token and changes often.
- **Shared client state** lives in two contexts: `AuthContext` exposes the token, the user name and a setter for signing in and out; `WishlistContext` holds the wishlist count so the navbar badge updates the moment an item is added or removed anywhere in the app.
- **Session** is stored in `localStorage` under `userToken` and `user`, and cleared on sign out.

### Forms and validation

Forms use react-hook-form with a Zod schema resolver. The schemas in `src/schemas` define the rules once and are shared by the form and its error messages:

- `loginSchema`: valid email, non-empty password.
- `signupSchema`: name of at least three characters, valid email, password of at least six characters, matching confirmation, and an Egyptian mobile number matching `01[0125]xxxxxxxx`.
- `addressSchema`: address name, details and city with length limits, plus the same Egyptian phone pattern.

Validation runs on touch, and API errors are surfaced in the same place as field errors.

### Styling

Tailwind CSS 4 is wired through the official Vite plugin, and HeroUI supplies the accessible primitives (buttons, spinners, avatar, one-time-code input). The palette is a deep green (`#0F2D28`) with an amber accent (`#F2B134`) on a light neutral background, applied consistently across the navbar, footer, buttons and cards. Layouts are mobile first, scaling from two product columns on small screens to four on desktop.

---

## API

The app is a client for the **FreshCart REST API** hosted at `https://ecommerce.routemisr.com`, using the `v1` endpoints for catalog, wishlist, addresses, reviews and authentication, and `v2` for the cart and orders. Requests are authorised with a JWT sent in a `token` header.

| Area | Endpoints used |
| --- | --- |
| Auth | `POST /api/v1/auth/signup`, `POST /api/v1/auth/signin`, `POST /api/v1/auth/forgotPasswords`, `POST /api/v1/auth/verifyResetCode`, `PUT /api/v1/auth/resetPassword`, `GET /api/v1/auth/verifyToken` |
| Products | `GET /api/v1/products?page=&limit=`, `GET /api/v1/products/:id`, `GET /api/v1/products?category[in]=:id`, `GET /api/v1/products?brand=:id` |
| Categories | `GET /api/v1/categories`, `GET /api/v1/categories/:id`, `GET /api/v1/categories/:id/subcategories` |
| Brands | `GET /api/v1/brands?limit=60`, `GET /api/v1/brands/:id` |
| Cart | `GET /api/v2/cart`, `POST /api/v2/cart`, `PUT /api/v2/cart/:productId`, `DELETE /api/v2/cart/:productId`, `DELETE /api/v2/cart` |
| Wishlist | `GET /api/v1/wishlist`, `POST /api/v1/wishlist`, `DELETE /api/v1/wishlist/:productId` |
| Addresses | `GET /api/v1/addresses`, `GET /api/v1/addresses/:id`, `POST /api/v1/addresses`, `DELETE /api/v1/addresses/:id` |
| Reviews | `GET /api/v1/products/:id/reviews?page=`, `POST /api/v1/products/:id/reviews`, `PUT /api/v1/reviews/:id`, `DELETE /api/v1/reviews/:id` |
| Orders | `POST /api/v2/orders/:cartId` (cash on delivery), `POST /api/v1/orders/checkout-session/:cartId` (online payment), `GET /api/v1/orders/user/:userId` |

The public catalog endpoints can be explored without a token, which makes the API documentation easy to test against.

---

## Roadmap

- [ ] Home and landing page with featured products, deals and category shortcuts.
- [ ] Product search with keyword input, plus filters for price range, brand and rating, and sorting.
- [ ] Wire the address book page (`Components/Addresses.jsx`) into a route and link it from the account menu.
- [ ] Move the API host into a single configuration module fed by an environment variable, instead of repeating it across components.
- [ ] Add toast notifications for cart, wishlist and review actions so every mutation confirms itself.
- [ ] Move the remaining axios calls onto TanStack Query for consistent caching and refetching.
- [ ] Order details page with a per-order timeline and a reorder action.
- [ ] Automated tests: unit tests for the Zod schemas and component tests for the cart and checkout flow.
- [ ] Continuous integration to run lint and build on every pull request.

---

## Screenshots

| Products | Product details | Custom 404 page |
| --- | --- | --- |
| <img src="screenshots/products.png" alt="Products page" width="320"> | <img src="screenshots/product-details.png" alt="Product details page" width="320"> | <img src="screenshots/not-found.png" alt="Custom 404 page" width="320"> |
| _Product catalog_ | _Product overview and image gallery_ | _Custom 404 screen_ |

A cart screenshot is coming.

**Live demo:** _add your deployment URL here_ <!-- TODO: e.g. https://your-app.vercel.app -->

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## Author

**Amr Abdelkarim**

- GitHub: [@Amr-Abdelkarim](https://github.com/Amr-Abdelkarim)
- Repository: [Amr-Abdelkarim/E-Commerce](https://github.com/Amr-Abdelkarim/E-Commerce)

Built as part of a front-end portfolio focused on React and full-stack development. Feedback, issues and pull requests are welcome.
