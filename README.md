# CleanCare - Modern Laundry & Cleaning Management Platform 🧺

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-emerald.svg)](https://www.mongodb.com/)

**CleanCare** is a full-stack, enterprise-grade laundry management system designed to bridge the gap between laundry shop owners and customers. It provides a seamless experience for booking services, tracking orders in real-time, and managing business operations with detailed analytics.

---

## 🚀 Key Features

### 👤 For Customers
- **Intuitive Booking**: Browse nearby shops and select from various services (Wash, Fold, Dry Clean, etc.).
- **Visual Context**: Upload up to 5 photos of clothes per order for verification and specific care.
- **Secure Payments**: Integrated with **Razorpay** for seamless Card/UPI payments or Cash on Delivery (COD).
- **Real-time Tracking**: Interactive timeline to track orders from "Pending" to "Delivered".
- **Review System**: Rate and review shops after successful delivery.
- **Dashboard**: Personalized overview of active/completed orders and recommended services.

### 🏪 For Shop Owners
- **Business Dashboard**: Comprehensive analytics on revenue, pending tasks, and order volume.
- **Service Management**: Create, update, and toggle services with custom pricing and durations.
- **Order Lifecycle Control**: Manage orders through specific stages (Accepted, In Progress, Ready, Delivered).
- **Photo Verification**: View customer-uploaded cloth photos to ensure accuracy.
- **Shop Profile**: Customize shop branding, location, and contact details.

### 🛡️ For Administrators (Super Admin)
- **Ecosystem Oversight**: Monitor total users, active shops, and platform-wide revenue.
- **User Management**: Promote users to Admin roles or delete accounts if necessary.
- **System Health**: Monitor platform metrics and registry of all assets.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Styling**: Vanilla CSS (with modern CSS variables & Design Tokens)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toasts**: [Sonner](https://sonner.emilkowal.ski/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: JWT (JSON Web Tokens) with Secure HTTP-Only Cookies
- **File Storage**: [Cloudinary](https://cloudinary.com/) (for cloth and shop images)
- **Email**: [Nodemailer](https://nodemailer.com/) (SMTP integration for order updates)
- **Payments**: [Razorpay API](https://razorpay.com/docs/api/)

---

## 🏗️ Architecture

```mermaid
graph TD
    User((User)) -->|React SPA| Frontend[Frontend - Vite/Redux]
    Frontend -->|REST API| Backend[Backend - Node/Express]
    Backend -->|Queries| DB[(MongoDB)]
    Backend -->|Images| Cloudinary[Cloudinary API]
    Backend -->|Payments| Razorpay[Razorpay API]
    Backend -->|Mails| SMTP[Nodemailer/SMTP]
```

---

## ⚙️ Environment Variables

### Backend (`.env`)
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
ACCESS_TOKEN_SECRET=your_secret
ACCESS_TOKEN_EXPIRY=1d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

# Razorpay
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_app_password
EMAIL_FROM=CleanCare <noreply@cleancare.com>

# Admin
SUPER_ADMIN_EMAIL=admin@cleancare.com
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_RAZORPAY_KEY_ID=your_key_id
VITE_SUPER_ADMIN_EMAIL=admin@cleancare.com
```

---

## 📦 Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/CleanCare.git
   cd CleanCare
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../Frontend
   npm install
   npm run dev
   ```

---

## 🛣️ API Endpoints (v1)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/user/register` | Register new user |
| `POST` | `/api/v1/user/login` | Login user |
| `POST` | `/api/v1/Order/create` | Create new order (Multipart) |
| `GET` | `/api/v1/shop/owner` | Get owner's shop details |
| `PATCH` | `/api/v1/Order/:id/status` | Update order status |
| `POST` | `/api/v1/payments/create-order` | Initialize Razorpay payment |

---

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information.

