# Notey Backend

A Node.js backend for the Notey note-taking application built with Express, Prisma, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- Docker & Docker Compose
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Start PostgreSQL Database
```bash
# Start the PostgreSQL container
docker-compose up -d

# Or using docker directly
docker run -d \
  --name notey-postgres \
  -e POSTGRES_DB=notey \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:15-alpine
```

### 3. Set up Database
```bash
# This runs Prisma migrations and generates the client
npm run init:db
```

### 4. Configure Environment Variables
Create a `.env` file in the backend directory:
```bash
# Server Configuration
PORT=3000
FRONTEND_URL=http://localhost:5173

# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/notey"

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary (Image Upload)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 5. Start Development Server
```bash
npm run dev
```

The backend will be running at `http://localhost:3000`

## 📋 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run init:db` - Initialize database with Prisma migrations

## 🗄️ Database

The application uses PostgreSQL with Prisma ORM. The database schema includes:

- **Users** - User accounts with authentication
- **Notes** - User-created notes/posts
- **Likes** - Like relationships between users and notes

## 🔧 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login
- `GET /api/me` - Get current user info
- `POST /api/logout` - User logout

### Notes
- `GET /api/notes` - Get all notes (authenticated users only)
- `POST /api/notes` - Create new note
- `DELETE /api/notes/:id` - Delete note

### Likes
- `POST /api/likes/:noteId` - Like a note
- `DELETE /api/likes/:noteId` - Unlike a note
- `GET /api/likes/:noteId` - Get likes for a note

### Profile
- `PUT /api/profile` - Update user profile (name, avatar)

## 🛠️ Technologies Used

- **Express.js** - Web framework
- **Prisma** - Database ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Socket.IO** - Real-time communication
- **Multer** - File uploads
- **Cloudinary** - Image hosting
- **Zod** - Schema validation

## 📁 Project Structure

```
backend/
├── src/
│   ├── middleware/     # Custom middleware (auth, upload, etc.)
│   ├── lib/           # Utilities (database, cloudinary, etc.)
│   ├── notes/         # Notes-related routes
│   ├── likes/         # Likes-related routes
│   ├── user/          # User-related routes
│   ├── env.ts         # Environment configuration
│   └── server.ts      # Main server file
├── prisma/
│   └── schema.prisma  # Database schema
└── package.json
```

## 🔒 Environment Variables

| Variable       | Description                                | Default                 |
| -------------- | ------------------------------------------ | ----------------------- |
| `PORT`         | Server port                                | `3000`                  |
| `DATABASE_URL` | PostgreSQL connection string               | Required                |
| `JWT_SECRET`   | JWT signing secret                         | Required                |
| `FRONTEND_URL` | Frontend application URL                   | `http://localhost:5173` |
| `CLOUDINARY_*` | Cloudinary configuration for image uploads | Optional                |

