# Maitretech Food App — Backend API

Node.js + Express + MongoDB REST API for the Maitretech coding challenge.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js v18+
- MongoDB running locally (`mongodb://localhost:27017`)

### 2. Install dependencies
```bash
cd maitretech-backend
npm install
```

### 3. Configure environment
Copy `.env.example` to `.env` (already done). Edit if needed:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/maitretech
JWT_SECRET=maitretech_super_secret_key_2024
JWT_EXPIRES_IN=7d
```

### 4. Seed sample products (optional)
```bash
node data/seed.js
```

### 5. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

---

## 📁 Project Structure

```
maitretech-backend/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Register, Login, Logout, Profile
│   ├── productController.js
│   └── cartController.js
├── middleware/
│   └── auth.js            # JWT protect middleware
├── models/
│   ├── User.js
│   ├── Product.js
│   └── Cart.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   └── cartRoutes.js
├── data/
│   └── seed.js            # Sample product seeder
├── .env
├── .env.example
├── package.json
└── server.js
```

---

## 📡 API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint         | Access  | Description         |
|--------|-----------------|---------|---------------------|
| POST   | `/register`     | Public  | Register new user   |
| POST   | `/login`        | Public  | Login user          |
| POST   | `/logout`       | Private | Logout user         |
| GET    | `/profile`      | Private | Get user profile    |

**Register body:**
```json
{ "fullName": "John Doe", "email": "john@example.com", "password": "123456" }
```

**Login body:**
```json
{ "email": "john@example.com", "password": "123456" }
```

**Auth Response (register/login):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1...",
  "user": { "id": "...", "fullName": "John Doe", "email": "john@example.com" }
}
```

> For all Private routes, send the token in the Authorization header:
> `Authorization: Bearer <token>`

---

### Product Routes — `/api/products`

| Method | Endpoint    | Access  | Description          |
|--------|------------|---------|----------------------|
| GET    | `/`        | Private | Get all products     |
| GET    | `/:id`     | Private | Get single product   |
| POST   | `/`        | Private | Create product       |
| PUT    | `/:id`     | Private | Update product       |
| DELETE | `/:id`     | Private | Delete product       |

**Create/Update body:**
```json
{
  "name": "Pizza",
  "price": 12.99,
  "image": "https://...",
  "description": "Delicious pizza",
  "category": "Pizza"
}
```

---

### Cart Routes — `/api/cart`

| Method | Endpoint            | Access  | Description              |
|--------|---------------------|---------|--------------------------|
| GET    | `/`                 | Private | Get user's cart          |
| POST   | `/add`              | Private | Add item to cart         |
| PUT    | `/update`           | Private | Update item quantity     |
| DELETE | `/remove/:productId`| Private | Remove item from cart    |
| DELETE | `/clear`            | Private | Clear entire cart        |

**Add to cart body:**
```json
{ "productId": "abc123", "quantity": 1 }
```

**Update cart body:**
```json
{ "productId": "abc123", "quantity": 3 }
```
> If quantity < 1, the item is automatically removed from cart.

---

## 🛠 Frontend Integration Notes

1. After login/register, store the `token` in `localStorage`.
2. Send `Authorization: Bearer <token>` header with every private request.
3. On logout, remove the token from `localStorage`.
4. Cart is user-specific and persisted in MongoDB.
