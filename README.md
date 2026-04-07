# Anbarasu | Portfolio

Full Stack Software Engineer · Backend Specialist · AI & Prompt Engineer

## Stack
- **Frontend**: React 18, Tailwind CSS, Vite
- **Backend**: Node.js, Express.js

## Project Structure
```
portfolio/
├── frontend/   # React + Tailwind + Vite (port 5173)
└── backend/    # Node.js + Express API  (port 5000)
```

## Run Locally

### Backend
```bash
cd backend
cp .env.example .env   # fill in your values
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| GET | /api/profile | All portfolio data |
| GET | /api/profile/info | Profile info |
| GET | /api/profile/skills | Skills |
| GET | /api/profile/experience | Experience |
| GET | /api/profile/projects | Projects |
| POST | /api/contact | Send contact message |
