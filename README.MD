# 🎟️ Event Registration System

A simple backend API built with Node.js, Express, and MongoDB for managing events and user registrations.

---

## 🚀 Features

- Create Events
- View All Events
- View Single Event
- Register User for Event
- View All Registrations
- Cancel Registration
- MongoDB database integration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Thunder Client (Testing Tool)

---

## 📁 Project Structure

event-registration-system
│
├── models
│ ├── Event.js
│ └── Registration.js
│
├── routes
│ ├── eventRoutes.js
│ └── registrationRoutes.js
│
├── server.js
└── package.json

---

## ⚙️ Setup Instructions

### 1. Install Dependencies
npm install


### 2. Run Server

npm start


---

## 🔗 API Endpoints

### Events
- POST /events → Create event
- GET /events → Get all events
- GET /events/:id → Get single event

### Registrations
- POST /registrations → Register user
- GET /registrations → View all registrations
- DELETE /registrations/:id → Cancel registration

---

## 🧪 Testing (Thunder Client)

Use Thunder Client in VS Code:

- POST /events → Create event
- GET /events → View events
- POST /registrations → Register user
- GET /registrations → View registrations
- DELETE /registrations/:id → Delete registration

---

## 📌 Database

MongoDB Local Connection:

mongodb://127.0.0.1:27017/eventDB


---

## 👨‍💻 Author

Talha Rajput

---

## ✅ Status

Completed ✔