# Notey 📝

A modern, real-time note-taking application built with React, Node.js, and PostgreSQL.

## ✨ Features

- **📝 Create & Manage Notes** - Write, edit, and organize your thoughts
- **❤️ Like System** - Like/unlike notes with real-time updates
- **👤 User Authentication** - Secure registration and login
- **🖼️ Profile Management** - Upload profile pictures and manage your account
- **📱 Responsive Design** - Works seamlessly on all devices
- **⚡ Real-time Updates** - Live updates via WebSocket connections
- **🔒 Secure Authentication** - JWT-based auth with httpOnly cookies

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Docker & Docker Compose
- npm or yarn

### Quick Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notey
   ```

2. **Start the Database**
   ```bash
   docker-compose up -d
   ```

3. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm run init:db
   npm run dev
   ```

4. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
notey/
├── backend/           # Node.js/Express API server
│   ├── src/
│   ├── prisma/        # Database schema & migrations
│   └── package.json
├── frontend/          # React application
│   ├── src/
│   └── package.json
├── docker-compose.yml # Database setup
└── README.md
```

## 📖 Documentation

- **[Backend README](./backend/README.md)** - API documentation and setup
- **[Frontend README](./frontend/README.md)** - Frontend development guide

## 🔧 Available Scripts

### Backend
```bash
cd backend
npm run dev      # Start development server
npm run build    # Build for production
npm run init:db  # Initialize database, run migrations and initialize Prisma client
```

### Frontend
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
```

## 🌐 Environment Variables

### Backend (.env)
```bash
PORT=3000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/notey"
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

*Note: For the Cloudinary variables, you will need to create a free Cloudinary account*

## 🔐 Security Features

- **JWT authentication** with httpOnly cookies
- **Password hashing** with bcrypt
- **Input validation** with Zod schemas
- **CORS protection** with proper origin validation
- **SQL injection prevention** via Prisma ORM

