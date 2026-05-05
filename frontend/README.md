# Food's Restaurant — React App

A full-stack React restaurant ordering app built with **Create React App**, **Tailwind CSS**, and **Context API**.

## Pages & Routes

| Route | Page | Auth Required |
|-------|------|---------------|
| `/login` | Login | No |
| `/register` | Sign Up | No |
| `/` | Welcome / GoTo Menu | Yes |
| `/menu` | Food Items | Yes |
| `/checkout` | Thank You | Yes |

## Setup

### 1. Install dependencies

```bash
npm install
npm install -D tailwindcss postcss autoprefixer
```

### 2. Configure your API URL

Create a `.env` file in the project root:

```
REACT_APP_API_URL=http://localhost:5000
```

Replace `http://localhost:5000` with your actual backend URL.

### 3. Run in development

```bash
npm start
```

### 4. Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── api.js                  # All API calls (auth, products, cart, orders)
├── App.js                  # Router + layout
├── index.js                # Entry point
├── index.css               # Tailwind + component styles
├── context/
│   └── AppContext.jsx       # Global state (user, cart, products)
├── components/
│   ├── Header.jsx          # Top nav with cart icon
│   ├── FoodCard.jsx        # Individual food item card
│   ├── CartModal.jsx       # Order summary modal
│   └── ProtectedRoute.jsx  # Auth guard
└── pages/
    ├── LoginPage.jsx
    ├── RegisterPage.jsx
    ├── HomePage.jsx
    ├── MenuPage.jsx
    └── CheckoutPage.jsx
```

## API Endpoints Used

| Method | Endpoint | Used In |
|--------|----------|---------|
| POST | `/api/auth/register` | RegisterPage |
| POST | `/api/auth/login` | LoginPage |
| POST | `/api/auth/logout` | Header |
| GET | `/api/products` | MenuPage |
| GET | `/api/cart` | On login |
| POST | `/api/cart/add` | FoodCard + |
| PUT | `/api/cart/update` | CartModal +/- |
| DELETE | `/api/cart/remove/:id` | CartModal when qty < 1 |
| DELETE | `/api/cart/clear` | After checkout |
| POST | `/api/orders/checkout` | CartModal → SAVE AND CHECKOUT |

## State Management

Uses **React Context API** (`AppContext`) for:
- `user` — authenticated user object
- `cart` — array of cart items with productId, name, price, quantity
- `products` — fetched menu items
- Loading/error states for products
- Cart modal open/close state

Token is stored in `localStorage` and sent as `Authorization: Bearer <token>` header.

## Features

- Form validation (email format, password min length, required fields)
- Protected routes redirect unauthenticated users to `/login`
- Session persistence via localStorage
- Cart badge shows total item count
- Food cards show quantity/cost once item is in cart
- Cart modal allows +/- adjustment; items auto-removed at 0
- Loading spinner and error + retry on product fetch
- Responsive grid layout (1 → 2 → 3 columns)
- Colors match design: `#3f51b5` primary, `#e91e8c` danger
