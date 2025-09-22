# Hello World Application

A modern full-stack Hello World application with React frontend, Node.js/Express backend, and PostgreSQL database hosted on Neon.

## 🚀 Live Demo

- **Frontend Application**: https://frontend-morphvm-a2pzzf0x.http.cloud.morph.so
- **Backend API**: https://backend-morphvm-a2pzzf0x.http.cloud.morph.so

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

## Frontend Application

The frontend is built with React, TypeScript, and Tailwind CSS v3.

### Features

- 📝 Create, read, and delete messages
- 🔍 Search messages by ID
- 💅 Modern, responsive UI with Tailwind CSS
- ⚡ Real-time updates
- 🎨 Beautiful gradient design
- 📱 Mobile-friendly interface

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set environment variables in `frontend/.env`:
```
REACT_APP_API_URL=https://backend-morphvm-a2pzzf0x.http.cloud.morph.so
PORT=3000
```

4. Run development server:
```bash
npm start
```

5. Build for production:
```bash
npm run build
```

6. Serve production build:
```bash
serve -s build -l 3000
```

## Technologies Used

### Frontend
- React 18
- TypeScript
- Tailwind CSS v3
- Axios for API calls

### Backend
- Node.js
- Express.js
- PostgreSQL (Neon)
- CORS for cross-origin requests
- dotenv for environment variables

## Project Structure

```
hello-world-app/
├── frontend/                # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── types.ts        # TypeScript types
│   │   ├── config.ts       # Configuration
│   │   └── App.tsx         # Main app component
│   └── package.json
├── server.js               # Express backend
├── package.json            # Backend dependencies
└── README.md               # This file
```
