# Blog API

A RESTful Blog API built using **Node.js, Express.js, PostgreSQL, and JWT authentication**.

## 🚀 Features

* User registration and login
* JWT authentication
* Create, read, update and delete blog posts
* User-specific posts
* Protected routes
* PostgreSQL database integration
* Password hashing
* RESTful API structure
* Error handling
* Environment variable configuration

## 🛠️ Technologies Used

* Node.js
* Express.js
* PostgreSQL
* JWT
* bcrypt
* REST API
* JavaScript

## 📁 Project Structure

```text
blog-api/
│
├── controllers/
├── routes/
├── models/
├── middleware/
├── config/
├── app.js
├── server.js
├── package.json
├── .env.example
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go to the project directory:

```bash
cd blog-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

The API will run on:

```text
http://localhost:5000
```

## 🔐 Authentication

The API uses JWT authentication for protected routes.

Users need to login and send the JWT token in the request header:

```text
Authorization: Bearer YOUR_TOKEN
```

## 📌 API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Blog Posts

```text
GET    /api/posts
GET    /api/posts/:id
POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id
```

## 🎯 Learning Purpose

This project was built to practice backend development concepts including:

* REST APIs
* Express.js
* PostgreSQL
* Authentication
* Middleware
* CRUD operations
* API architecture

## 👨‍💻 Author

**Your Name**

GitHub: [Your GitHub Profile]
