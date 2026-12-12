# Secure Connect and Communication Platform (Web Dev III — Lab 4)

**Author:** Ajij Sharma  
**Roll Number:** 2501660020  
**Course:** Web Dev III (Unit 4 — Lab Practicals)  

## Overview
A secure server-side backend built with **Node.js**, **Express.js**, **MongoDB**, **JWT**, **bcrypt**, **dotenv**, and **Socket.IO**. It supports user authentication, password hashing, stateless JWT sessions (via Cookie and Bearer token), Role-Based Access Control (RBAC), protected CRUD operations for personal notes, event-driven logging via Node.js `EventEmitter`, and real-time room-based chat using Socket.IO.

## Folder Structure
```text
secure-connect-lab4/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── server.js
├── events/
│   └── appEvents.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   └── Note.js
└── routes/
    ├── authRoutes.js
    └── noteRoutes.js
```

## Setup & Installation
1. Clone the repository and open the folder:
   ```bash
   git clone https://github.com/aajijsharma-sudo/secure-connect-lab4.git
   cd secure-connect-lab4
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory using `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/secure_connect_lab4
   JWT_SECRET=super_secret_webdev3_key_2026
   ```
4. Start the server:
   ```bash
   node server.js
   ```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/signup` — Register a new user (`username`, `email`, `password`, optional `role`)
- `POST /api/auth/login` — Authenticate user, generate JWT, and set HTTP-only `token` cookie

### Protected Notes (`/api/notes`)
*(Requires valid JWT in `Cookie: token=<jwt>` or `Authorization: Bearer <jwt>`)*
- `POST /api/notes` — Create a new personal note
- `GET /api/notes` — Retrieve all notes belonging to the logged-in user
- `PUT /api/notes/:id` — Update a specific note owned by the user
- `DELETE /api/notes/:id` — Delete a specific note owned by the user
- `GET /api/notes/admin/all` — Admin-only RBAC route to view all notes

## Real-Time Chat (Socket.IO Events)
- `joinRoom` — Join a chat room (e.g., `"general"`)
- `chatMessage` — Send `{ room, sender, message }` to broadcast messages in real time
