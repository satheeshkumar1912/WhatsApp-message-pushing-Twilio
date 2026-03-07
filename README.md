# WhatsApp SMS

A full-stack app to send WhatsApp messages via Twilio. Users register, log in, and send messages from the web UI.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), Twilio, JWT, bcrypt
- **Frontend:** React, React Router, Axios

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
