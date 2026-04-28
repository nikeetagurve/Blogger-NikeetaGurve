# Blogger-NikeetaGurve

A full-stack blogging application built with React and Node.js.

## Tech Stack
- **Frontend:** React, Material-UI, Axios, React Router
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, MD5

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env   # add your MongoDB URI
npm start              # runs on http://localhost:3000
```

### Frontend
```bash
cd frontend
npm install
npm start              # runs on http://localhost:3001
```

## Features
- User login with JWT authentication
- Posts, Authors, Categories, Comments CRUD
- Admin dashboard with Material-UI DataGrid
