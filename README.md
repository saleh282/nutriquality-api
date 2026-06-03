# 🥗 NutriQuality API

RESTful API for **"مُستشارك الغذائي الذكي"** — a nutrition consultation booking platform. Built with Node.js, Express.js, and MongoDB.

---

## 🚀 Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing

---

## 📁 Project Structure

```
nutriquality-api/
├── server.js
├── .env
├── models/
│   ├── User.js
│   └── Appointment.js
├── controllers/
│   ├── auth.controller.js
│   ├── appointment.controller.js
│   └── admin.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── appointment.routes.js
│   └── admin.routes.js
└── middleware/
    └── auth.middleware.js
```

---

## ⚙️ Setup

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nutriquality
JWT_SECRET=your_secret_key_here
```

3. Run the server:
```bash
# Development
npm run dev

# Production
npm start
```

---

## 📡 API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | ❌ |
| POST | `/api/auth/login` | Login and get JWT | ❌ |

### Appointments

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/appointments/book` | Book a new appointment | ✅ User |
| GET | `/api/appointments/my-appointments` | Get user's appointments | ✅ User |

### Admin

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/admin/appointments` | Get all appointments | ✅ Admin |
| PUT | `/api/admin/appointments/:id` | Update appointment status | ✅ Admin |

---

## 🧪 Postman Examples

### Register
```json
POST /api/auth/register
{
  "name": "Ahmed Ali",
  "email": "ahmed@example.com",
  "password": "123456",
  "phone": "01012345678"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "ahmed@example.com",
  "password": "123456"
}
```

### Book Appointment *(requires Bearer Token)*
```json
POST /api/appointments/book
{
  "date": "2025-07-15",
  "time": "10:00 AM",
  "consultationType": "Therapeutic Nutrition",
  "notes": "I need help with diabetes diet"
}
```

### Update Status *(Admin only)*
```json
PUT /api/admin/appointments/:id
{
  "status": "Confirmed"
}
```

---

## 🔐 Authentication

All protected routes require a JWT token in the request header:

```
Authorization: Bearer <your_token_here>
```

To create an **Admin** account, register with `"role": "admin"` in the request body.

---

## 📄 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden (Admins only) |
| 404 | Not Found |
| 500 | Server Error |
