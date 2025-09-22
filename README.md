# Hello World Application

A simple Hello World application with a Node.js/Express backend and PostgreSQL database hosted on Neon.

## Backend API

The backend is built with Node.js, Express, and uses PostgreSQL (Neon) for data storage.

### Base URL
- Production: `https://backend-morphvm-a2pzzf0x.http.cloud.morph.so`
- Local: `http://localhost:3001`

### Endpoints

#### GET /
- Returns a welcome message
- Response: `{ "message": "Hello World API is running!" }`

#### GET /health
- Health check endpoint
- Response: `{ "status": "healthy", "database": "connected" }`

#### GET /api/messages
- Get all messages from the database
- Response: Array of message objects

#### GET /api/messages/:id
- Get a specific message by ID
- Response: Single message object

#### POST /api/messages
- Create a new message
- Request body: `{ "content": "Your message here" }`
- Response: Created message object

#### DELETE /api/messages/:id
- Delete a message by ID
- Response: Confirmation with deleted message

### Database

The application uses a PostgreSQL database hosted on Neon with the following schema:

```sql
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Running Locally

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```
PORT=3001
DATABASE_URL=your_neon_database_url
```

3. Start the server:
```bash
npm start
```

## Technologies Used

- Node.js
- Express.js
- PostgreSQL (Neon)
- CORS for cross-origin requests
- dotenv for environment variables
