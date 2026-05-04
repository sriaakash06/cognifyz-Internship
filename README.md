cat > /mnt/user-data/outputs/cognifyz_README.md << 'EOF'
# 🛒 Cognifyz Full-Stack Web Development Internship

A full-stack **Online Store** project built during the Cognifyz Technologies Web Development Internship Program. The project is developed incrementally across 6 tasks, covering everything from basic HTML/server setup to advanced API integration and authentication.

---

## 📌 Overview

This repository documents my journey through Cognifyz's internship program, where I built a fully functional e-commerce web application using **Node.js**, **Express**, **EJS**, **MongoDB**, and **JavaScript**.

---

## 🗂️ Task Breakdown

| Folder   | Task | Description |
|----------|------|-------------|
| `Task-1` | HTML Structure & Basic Server | Set up Express server, EJS templating, and basic HTML forms for product listing and user registration |
| `Task-2` | Validation & Inline Styles | Added client-side and server-side form validation, inline JavaScript for real-time feedback |
| `Task-3` | Advanced CSS & Responsive Design | Implemented Bootstrap, CSS Grid/Flexbox, animations, and mobile-responsive layouts |
| `Task-4` | Dynamic DOM & Complex Validation | Password strength checks, dynamic cart updates, client-side routing without page reload |
| `Task-5` | REST API & Front-End Integration | Built RESTful endpoints for products/orders, integrated Fetch API for dynamic data loading |
| `Task-6` | Database & Authentication | MongoDB with Mongoose, JWT/Passport.js authentication, bcrypt password hashing |

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | HTML, CSS, Bootstrap, EJS, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Authentication** | Passport.js, JWT, bcrypt |
| **Templating** | EJS (Embedded JavaScript) |
| **Tools** | dotenv, express-validator, nodemon |

**Languages Used:**
- JavaScript – 46.1%
- HTML – 20.2%
- CSS – 19.5%
- EJS – 14.2%

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/sriaakash06/cognifyz-Internship.git

# Navigate into any task folder
cd cognifyz-Internship/Task-1

# Install dependencies
npm install

# Create a .env file and add:
# MONGODB_URI=your_mongodb_uri
# JWT_SECRET=your_secret_key
# PORT=3000

# Start the development server
npm run dev
```

---

## 📁 Project Structure (Task-6 Final)

```
online-store/
├── config/          # DB and Passport config
├── controllers/     # Route logic (auth, products, orders)
├── middleware/      # Auth checks, rate limiting
├── models/          # Mongoose schemas (User, Product, Order)
├── routes/          # Express route definitions
├── views/           # EJS templates
│   ├── pages/       # Main pages
│   └── partials/    # Reusable header/footer
├── public/          # Static assets (CSS, JS, images)
├── services/        # Payment, email, search services
├── utils/           # Validators, helpers, logger
├── .env             # Environment variables
└── server.js        # Entry point
```

---

## ✨ Features

- 🔐 User registration & login with JWT authentication
- 🛍️ Product listing with search and filtering
- 🛒 Dynamic cart management
- 📦 Order processing workflow
- 📱 Fully responsive UI with Bootstrap
- ✅ Client-side and server-side validation
- 🔒 Protected routes with middleware

---

## 🏢 About Cognifyz Technologies

Cognifyz Technologies is an AICTE-approved company offering skill-based virtual internships in web development, data science, and AI.

---

## 👤 Author

**Sri Aakash** — [@sriaakash06](https://github.com/sriaakash06)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
EOF
