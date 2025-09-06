// Backend-related type definitions for the frontend

export interface User {
  id: string;
  email: string;
  name: string;
  profilePic?: string;
}

export interface Like {
  id: string;
  userId: string;
  noteId: string;
  user: {
    id: string;
    name: string;
    profilePic?: string;
  };
  createdAt: string;
}

export interface Note {
  id: string;
  content: string;
  userId: string;
  user: {
    id: string;
    name: string;
    profilePic?: string;
  };
  createdAt: string;
  likesCount: number;
  isLikedByCurrentUser: boolean;
  likes: Like[];
}

export interface CreateNoteRequest {
  content: string;
}

// Form-related types
export interface ProfileFormData {
  name: string;
}

// API Response types (for login/register)
export interface LoginResponse {
  user: User;
}

export interface RegisterResponse {
  user: User;
}

// Socket event types
export interface NoteLikedEvent {
  noteId: string;
  like: {
    id: string;
    user: {
      id: string;
      name: string;
      profilePic?: string;
    };
    createdAt: string;
  };
}

export interface NoteUnlikedEvent {
  noteId: string;
  userId: string;
}
