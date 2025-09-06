# Notey Frontend

A modern React frontend for the Notey note-taking application built with TypeScript, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Backend server running (see backend README)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

### 3. Open in Browser
Navigate to `http://localhost:5173` in your browser to start using Notey!

## 📋 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🎨 Features

- **📝 Note Creation** - Create and manage notes
- **❤️ Like System** - Like/unlike notes with real-time updates
- **👤 User Authentication** - Register, login, and manage profile
- **🖼️ Profile Pictures** - Upload and manage profile images
- **📱 Responsive Design** - Works on desktop and mobile
- **⚡ Real-time Updates** - Live updates via WebSocket
- **🔒 Secure** - JWT-based authentication


## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Modal.tsx
│   │   ├── Input.tsx
│   │   └── ...
│   ├── pages/         # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Profile.tsx
│   ├── contexts/      # React contexts
│   │   └── AuthContext.tsx
│   ├── hooks/         # Custom React hooks
│   │   └── useNotes.ts
│   ├── lib/           # Utilities and configuration
│   │   ├── api.ts
│   │   ├── types.ts
│   │   └── schemas.ts
│   └── main.tsx       # Application entry point
├── index.html         # HTML template
└── package.json
```

## 🔧 Configuration

The frontend connects to the backend API at `http://localhost:3000`. If your backend is running on a different port or host, update the `API_BASE` constant in `src/lib/api.ts`.

## 🔗 API Integration

The frontend communicates with the backend through REST API endpoints:

- **Authentication**: `/api/register`, `/api/login`, `/api/me`
- **Notes**: `/api/notes` (CRUD operations)
- **Likes**: `/api/likes` (like/unlike operations)
- **Profile**: `/api/profile` (user profile updates)
