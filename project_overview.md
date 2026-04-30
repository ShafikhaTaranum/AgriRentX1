# AgriRentX Project Overview 🚜

This document provides a technical bird's-eye view of the AgriRentX application, covering its architecture, tech stack, and core integrations.

## 🏛️ System Architecture
AgriRentX follows a modern **Client-Server Architecture**:
- **Frontend (Client)**: A responsive React application providing the user interface.
- **Backend (Server)**: A Node.js/Express API handling business logic, authentication, and data management.
- **Database**: A lightweight, file-based SQLite database for persistent storage.

---

## 🛠️ Tech Stack & Languages
| Layer | Technologies / Languages |
| :--- | :--- |
| **Frontend** | React.js, JavaScript (ES6+), HTML5, CSS3 (Tailwind CSS) |
| **Backend** | Node.js, Express.js, JavaScript |
| **Database** | SQLite3 |
| **Build Tools** | Vite (Frontend), NPM (Package Management) |

---

## 🔗 Technical Connections

### 1. Backend to Database (SQLite)
The backend uses the `sqlite3` library to communicate with a local file named [database.sqlite](file:///c:/Users/Mohammed%20Rafi/OneDrive/Desktop/AgriRentX1/backend/database.sqlite).
- **Initialization**: On startup, the server automatically creates tables (Users, Equipment, Bookings, Reviews) if they don't exist.
- **Queries**: Uses standard SQL for CRUD operations (Create, Read, Update, Delete).
- **Security**: Passwords are never stored in plain text; they are hashed using `bcrypt` before being saved to the database.

### 2. Frontend to Backend (API)
The two layers communicate over **HTTPS/REST** using `Axios`.
- **Data Flow**: The frontend sends JSON requests (e.g., "Book this tractor") to Express routes. The backend processes these and returns JSON responses.
- **Authentication**: Secured via **JWT (JSON Web Tokens)**. When a user logs in, the backend sends a "token" which the frontend stores and includes in the header of every subsequent request (`Authorization: Bearer <token>`).

---

## 📦 Key Modules & Libraries

### Frontend Libraries
- **React Router Dom**: For seamless page navigation without refreshing.
- **Lucide React**: Premium icon set for a modern look.
- **Tailwind CSS**: For high-performance, responsive styling and animations.
- **Axios**: For making clean, reliable API calls.

### Backend Libraries
- **Express**: The backbone for handling URL routes and middleware.
- **JWT**: Handles secure user sessions and permissions.
- **Bcrypt**: For industrial-grade password encryption.
- **Multer**: Handles file/image uploads for machinery listings.
- **Nodemailer**: (Optional) For sending automated email notifications.
- **Stripe**: Integrated for handling secure payments (Credit/Debit/UPI).

---

## 🔑 Configuration & API Keys
Sensitive information is kept secure in a [.env](file:///c:/Users/Mohammed%20Rafi/OneDrive/Desktop/AgriRentX1/backend/.env) file (never shared publicly):
- **JWT_SECRET**: Key for signing user tokens.
- **STRIPE_SECRET_KEY**: For payment gateway integration.
- **CLOUDINARY_URL**: (If using Cloudinary) For cloud-based image storage.
- **EMAIL_USER/PASS**: Credentials for the notification system.

---

## 🚀 Presentation Highlights
- **Mandatory Rental Agreement**: A unique legal layer ensuring renter accountability.
- **Real-time Availability**: Dynamic conflict checking ensures no double-bookings.
- **Owner Dashboard**: Direct controls for owners to accept or reject rental requests.
- **Premium UI**: Dark-mode support, smooth transitions, and high-quality image galleries.
