# 🩸 Blood Donor Registry

A MERN stack mini project with full CRUD, search/filter, and dashboard stats.

---

## Tech Stack
- **MongoDB** – Database
- **Express.js** – Backend REST API
- **React.js** + **React Router v6** – Frontend
- **Node.js** – Runtime
- **Axios** – HTTP client

---

## Features
- ✅ Register new donors
- ✅ View all donors in a table
- ✅ Search by name, city, or phone
- ✅ Filter by blood group
- ✅ Edit donor information
- ✅ Delete donors
- ✅ Dashboard with stats (total donors, by blood group, top cities)

---

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB running locally (or use MongoDB Atlas)

### 1. Clone / download the project

### 2. Backend Setup
```bash
cd backend
npm install
```
Edit `.env` if needed:
```
MONGO_URI=mongodb://localhost:27017/blooddonordb
PORT=5000
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**  
Backend runs on **http://localhost:5000**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/donors | Get all donors (supports ?search= & ?bloodGroup=) |
| GET | /api/donors/stats | Dashboard stats |
| GET | /api/donors/:id | Get single donor |
| POST | /api/donors | Create donor |
| PUT | /api/donors/:id | Update donor |
| DELETE | /api/donors/:id | Delete donor |

---

## Project Structure
```
blood-donor-registry/
├── backend/
│   ├── models/Donor.js
│   ├── routes/donors.js
│   ├── server.js
│   └── .env
└── frontend/
    └── src/
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── DonorList.jsx
        │   ├── AddDonor.jsx
        │   └── EditDonor.jsx
        ├── components/Navbar.jsx
        ├── App.jsx
        └── index.css
```
