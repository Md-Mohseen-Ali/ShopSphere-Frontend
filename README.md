# 🛍️ ShopSphere - Frontend

<div align="center">

# E-Commerce Web Application

A modern and responsive frontend for the ShopSphere e-commerce platform built with **React.js** and **Vite**.

</div>

---

## 📖 Overview

ShopSphere Frontend provides a modern, responsive, and user-friendly interface for customers and administrators. It communicates with the Spring Boot backend using REST APIs and delivers a seamless shopping experience with secure authentication and intuitive navigation.

---

## ✨ Features

- 🔐 JWT Authentication
- 👤 Customer Registration
- 🔑 Secure Login
- 🏠 Responsive Home Page
- 🛍️ Product Catalog
- 🔍 Product Search
- ❤️ Wishlist Management
- 🛒 Shopping Cart
- 💳 Checkout with clearly labelled simulated payment
- 🖼️ Admin-managed product image URLs with fallback placeholders
- ✨ Browsing-history-based product suggestions
- 📦 Order Tracking
- 📋 Order History
- 👨‍💼 Admin Dashboard
- 📱 Responsive Design

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend Framework |
| Vite | Build Tool |
| React Router DOM | Client-side Routing |
| Axios | API Communication |
| CSS3 | User Interface Styling |

---

## 📁 Project Structure

```text
src/
│
├── api/
├── assets/
├── components/
├── context/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── services/
├── utils/
├── App.jsx
└── main.jsx
```

---

##  Installation

### Clone the repository

```bash
git clone https://github.com/Md-Mohseen-Ali/ShopSphere-Frontend.git
```

### Navigate to the project

```bash
cd ShopSphere-AI-Frontend
```

### Configure the API URL

Copy the example environment file and set the backend URL:

```bash
cp .env.example .env
```

For local development, the default example points to `http://localhost:8080`.
For a deployed frontend, configure `VITE_API_BASE_URL` in the hosting platform with the deployed backend URL.

### Configure the API URL

Copy `.env.example` to `.env` for local development, then adjust `VITE_API_BASE_URL` if your backend runs elsewhere. Do not commit the local `.env` file. In Vercel or another host, set `VITE_API_BASE_URL` as a build-time environment variable.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🔗 Backend Repository

The backend source code is available here:

https://github.com/Md-Mohseen-Ali/shopsphere-Backend
---

## 👨‍💻 Developer

**Md Mohseen Ali**

B.Tech – Computer Science & Engineering

Lovely Professional University

---

## 📄 License

This project is developed for educational and portfolio purposes.
