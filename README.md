# 🏠 Smart Hostel Room Allocation System

A full-stack web application for managing and allocating hostel rooms. Built with React, TypeScript, Express.js, MySQL, and Tailwind CSS.

## ✨ Features

- ✅ Add and manage hostel rooms
- ✅ View complete room inventory
- ✅ Search rooms by capacity and amenities (AC, Washroom)
- ✅ Smart room allocation
- ✅ Real-time data sync with MySQL database
- ✅ Modern responsive UI with dark theme

## 🛠 Tech Stack

**Frontend**: React 19, TypeScript, Vite, Tailwind CSS  
**Backend**: Node.js, Express.js, MySQL 8.0+, mysql2  
**Database**: MySQL with connection pooling

## Project Structure

```
Assignment_01/
├── frontend/
│   ├── src/
│   │   ├── components/          # UI components
│   │   ├── context/             # Global state management
│   │   ├── api.ts               # API calls
│   │   └── App.tsx
│   └── package.json
│
└── backend/
    ├── server.js                # Express server & routes
    ├── db.js                    # MySQL connection
    ├── setup.js                 # Database init
    └── package.json
```

## 📦 Prerequisites

- Node.js v18+
- MySQL 8.0+
- npm v9+

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
```

Create `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hostel_db
PORT=5000
```

Run database setup:

```bash
npm run setup
```

Start backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start frontend:

```bash
npm run dev
```

## 🌐 Access Application

- **Frontend**: http://localhost:5173 (or 5174 if port busy)
- **Backend API**: http://localhost:5000/api

## 📡 API Endpoints

| Method | Endpoint         | Description                  |
| ------ | ---------------- | ---------------------------- |
| GET    | `/api/rooms`     | Get all rooms (with filters) |
| POST   | `/api/rooms`     | Add new room                 |
| GET    | `/api/rooms/:id` | Get specific room            |
| PUT    | `/api/rooms/:id` | Update room                  |
| DELETE | `/api/rooms/:id` | Delete room                  |
| GET    | `/api/health`    | Health check                 |

### Query Parameters for GET /api/rooms

```bash
GET /api/rooms?capacity=2&ac=true&wash=false
```

### Example: Add Room

```bash
POST /api/rooms
{
  "roomNo": "A101",
  "capacity": 2,
  "hasAC": true,
  "hasAttachedWashroom": true
}
```

## Database Schema

```sql
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roomNo VARCHAR(50) NOT NULL UNIQUE,
  capacity INT NOT NULL,
  hasAC BOOLEAN DEFAULT FALSE,
  hasAttachedWashroom BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

##  How to Use

**Adding a Room**: Fill the form with room number, capacity, and select amenities → Click "Add Room"

**Searching Rooms**: Set capacity, select AC/Washroom preferences → Click "Search Rooms" → View results

**Allocating**: After search, click "Allocate Room" → System selects best match

## Architecture

```
Frontend (React Context) → API Calls (Fetch) → Backend (Express) → MySQL
```

- **Frontend**: React Context API for state management
- **Backend**: Express routes with MySQL pooling
- **Database**: Persistent MySQL storage

## Environment Variables

**Backend (.env)**

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=hostel_db
PORT=5000
```

**Frontend (.env)**

```env
VITE_BACKEND_URL=http://localhost:5000
```

## Troubleshooting

| Error                            | Solution                                    |
| -------------------------------- | ------------------------------------------- |
| "address already in use :::5000" | Change PORT in `.env`                       |
| "Cannot find module 'mysql2'"    | Run `npm install` in backend                |
| "Access Denied for user"         | Check DB credentials in `.env`              |
| "Failed to fetch rooms"          | Ensure backend is running                   |
| "CORS error"                     | Check VITE_BACKEND_URL matches backend PORT |

## Sample Data

Pre-loaded rooms:

| Room | Capacity | AC  | Washroom |
| ---- | -------- | --- | -------: |
| A101 | 2        | ✓   |        ✓ |
| A102 | 3        | ✗   |        ✗ |
| B201 | 2        | ✓   |        ✗ |
| B202 | 4        | ✓   |        ✓ |
| C301 | 1        | ✗   |        ✓ |

## UI Features

- Responsive design (desktop/tablet/mobile)
- Dark gradient theme
- Real-time updates
- Color-coded status messages
- Smooth transitions and hover effects

## Security

- Input validation on server
- Unique constraints on room numbers
- Parameterized SQL queries
- CORS protection

##  Performance

- MySQL connection pooling
- React Context for state management
- Backend filtering
- Optimized rendering

## Deployment

**Frontend**: Build and deploy `dist` folder to Vercel/Netlify

```bash
npm run build
```

**Backend**: Deploy to Heroku/AWS with production `.env`

## Support

1. Check Troubleshooting section
2. Verify environment variables
3. Ensure MySQL is running
4. Check terminal for errors
5. Verify servers on correct ports

## License

Open source - Educational purposes

---

**Status**: Fully Functional | **Last Updated**: January 19, 2026
