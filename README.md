# WhatsApp SMS – Send WhatsApp Messages From the Browser

WhatsApp SMS is a small full‑stack app that lets you send WhatsApp messages right from your browser.

You create an account, log in, type a phone number and a message, and the app sends it using Twilio’s WhatsApp API while saving a record to MongoDB. It’s a great little project to understand how a real‑world MERN‑style app hangs together end‑to‑end.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), Twilio, JWT, bcrypt
- **Frontend:** React, React Router, Axios

---

## Features

- **User registration & login**
  - Register with name, email, and password.
  - Login with JWT‑based authentication.
  - Frontend protects the “send message” page with a simple auth guard.

- **Send WhatsApp messages**
  - Enter a WhatsApp number (with country code) and a message.
  - Backend calls Twilio’s WhatsApp API to send the message.
  - Messages are stored in MongoDB for later use/extension.

- **End‑to‑end full stack**
  - React SPA on the frontend.
  - Node.js/Express API on the backend.
  - MongoDB for persistence.
  - Clean separation between auth, messaging, and configuration.

---

## Tech Stack

**Backend**

- Node.js
- Express
- MongoDB with Mongoose
- Twilio (WhatsApp API)
- JSON Web Tokens (JWT)
- bcrypt for password hashing

**Frontend**

- React (Create React App)
- React Router
- Axios

---

## How It Works (High Level)

1. **User signs up**  
   The frontend sends a `POST /api/auth/register` request to the backend with name, email, and password. The backend hashes the password and stores a `User` in MongoDB.

2. **User logs in**  
   The frontend sends a `POST /api/auth/login` request. If the credentials are correct, the backend returns a JWT. The frontend stores this token (e.g. in `localStorage`).

3. **Protected route**  
   The “Send Message” page is wrapped in a `ProtectedRoute` that only renders if a token is present. If not, the user is redirected to the login page.

4. **Send WhatsApp message**  
   When the user submits the form, the frontend calls `POST /api/messages/send` with `{ to, message }`.  
   The backend:
   - Verifies the JWT (auth middleware).
   - Calls `twilio.messages.create(...)` with your WhatsApp‑enabled Twilio number and the target WhatsApp number.
   - Stores the message document in MongoDB.

5. **Future extension**  
   With the data already stored, it’s easy to add a “Sent Messages” history page or analytics later.

---

## Project Structure

At a high level:

```bash
whatsappsms/
├── backend/          # Express API, MongoDB, Twilio integration
│   ├── src/
│   │   ├── config/   # db and Twilio configuration
│   │   ├── models/   # Mongoose models (User, Message)
│   │   ├── middleware/   # auth middleware
│   │   ├── controllers/  # auth + message controllers
│   │   ├── routes/       # auth + message routes
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env           # NOT committed (your local secrets)
│
├── ui/               # React frontend
│   ├── src/
│   │   ├── api/      # Axios API helpers
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── styles/
│   │   └── index.js
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js (v16+)
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- [Twilio](https://www.twilio.com/) account (Account SID, Auth Token, WhatsApp-enabled number)

## Setup

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/whatsappsms.git
cd whatsappsms
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/whatsappsms?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1415xxxxxxxx
```

Start the server:

```bash
npm start
```

Server runs at **http://localhost:5000**.

### 3. Frontend

```bash
cd ui
npm install
npm start
```

App runs at **http://localhost:3000**.

## Usage

1. **Register** – Create an account (name, email, password).
2. **Login** – Sign in with email and password.
3. **Send message** – Enter recipient WhatsApp number (with country code, e.g. `+919876543210`) and message text.

For Twilio WhatsApp Sandbox, the recipient must first send the join code to your sandbox number from their WhatsApp.

## Project Structure

```
whatsappsms/
├── backend/          # Express API, MongoDB, Twilio
├── ui/               # React frontend
├── .gitignore
└── README.md
```

## License

ISC
