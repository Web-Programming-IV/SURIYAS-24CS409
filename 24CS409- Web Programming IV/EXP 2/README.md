# SURIYA CUSTOM — Costume & Design Studio

A responsive React storefront backed by an Express REST API and MongoDB. The app includes costume collections, custom design and contact forms, account registration and login, JWT-protected routes, and a sample collection.

## Project structure

```text
.
├── backend/
│   ├── config/db.js
│   ├── controllers/      # Request handlers
│   ├── middleware/       # JWT authentication and API errors
│   ├── models/           # User, Costume, CustomDesign, ContactMessage
│   ├── routes/           # Authentication, costumes, design briefs, contact
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │       ├── assets/
    │   ├── context/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    └── vite.config.js
```

## Requirements and setup

- Node.js 18 or newer and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

From the project root in the VS Code terminal:

```powershell
npm run install:all
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` and set `MONGODB_URI` and a long, unique `JWT_SECRET`. The example URI uses a local database; for Atlas, paste the connection URI supplied by your cluster. Keep `.env` private and never commit real credentials.

Seed six sample costume designs, then run the frontend and API together:

```powershell
npm run seed
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API runs at `http://localhost:5000`; `GET /api/health` checks that the server is available. To run only one side, use `npm run dev --prefix backend` or `npm run dev --prefix frontend`. For a production frontend bundle, run `npm run build --prefix frontend`.

The frontend proxies `/api` requests to port 5000 during development. To use a different API origin, define `VITE_API_URL` in a `frontend/.env` file, for example `VITE_API_URL=http://localhost:5000/api`.

## REST API

All responses use JSON. Errors have a `message` field. Protected endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health check |
| POST | `/api/auth/register` | Public | Create an account and return a JWT |
| POST | `/api/auth/login` | Public | Validate credentials and return a JWT |
| GET | `/api/auth/me` | Signed in | Return the current account |
| GET | `/api/costumes` | Public | List costumes; optional `?category=Party%20Wear` |
| GET | `/api/costumes/:id` | Public | Retrieve one costume |
| POST | `/api/costumes` | Signed in | Add a costume |
| PUT | `/api/costumes/:id` | Signed in | Update a costume |
| DELETE | `/api/costumes/:id` | Signed in | Delete a costume |
| POST | `/api/designs` | Public | Submit a custom design brief |
| GET | `/api/designs/mine` | Signed in | List the signed-in user's design briefs |
| GET | `/api/designs` | Signed in | List design briefs for the signed-in user |
| POST | `/api/contact` | Public | Save a contact message |

Passwords are hashed with bcrypt before storage. Costume mutations and design retrieval require a valid JWT. Design briefs submitted while signed in are associated with that account; public submissions are stored without an account association. Costume image fields accept image URLs.

## Try the five lab experiments

1. **MERN foundation:** Configure MongoDB and start both development servers. Check the health endpoint, then open the frontend and confirm collections load through the API.
2. **REST and MongoDB:** Seed data and test `GET /api/costumes`; register and use the returned token to test costume `POST`, `PUT`, and `DELETE` endpoints. Submit a design brief and check the matching MongoDB collections.
3. **React UI:** Explore the routed Home, Collections, Custom Design, About, Contact, Login, and Registration pages. Filter categories and open a collection detail.
4. **Authentication:** Register, log out, log in, then visit `/my-designs` while signed out and signed in. Verify the signed-out redirect and JWT-protected API behavior.
5. **Validation and errors:** Try empty and malformed fields, a short password, mismatched passwords, and a short design brief. Stop the API temporarily to see the network error; restore MongoDB and the API to submit successfully.

## Data models

- **User:** username, normalized email, bcrypt password hash, createdAt
- **Costume:** costumeName, category, description, price, image URL, sizes, colors
- **CustomDesign:** customerName, email, category, size, color, designDescription, optional user reference, createdAt
- **ContactMessage:** name, email, message, createdAt
