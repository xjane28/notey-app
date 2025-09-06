import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { useAuth } from '../contexts/AuthContext';
import { apiRequest } from '../lib/api';
import type {
  Note,
  CreateNoteRequest,
  NoteLikedEvent,
  NoteUnlikedEvent,
} from '../lib/types';

export function useNotes() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [newNoteContent, setNewNoteContent] = useState('');

  // Fetch all notes
  const { data: notes = [], isLoading: notesLoading } = useQuery({
    queryKey: ['notes'],
    queryFn: () => apiRequest('/notes'),
  });

  // Create note mutation
  const createNoteMutation = useMutation({
    mutationFn: (data: CreateNoteRequest) =>
      apiRequest('/notes', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setNewNoteContent('');
    },
  });

  // Delete note mutation
  const deleteNoteMutation = useMutation({
    mutationFn: (noteId: string) =>
      apiRequest(`/notes/${noteId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  // Like note mutation
  const likeNoteMutation = useMutation({
    mutationFn: (noteId: string) =>
      apiRequest(`/likes/${noteId}`, {
        method: 'POST',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  // Unlike note mutation
  const unlikeNoteMutation = useMutation({
    mutationFn: (noteId: string) =>
      apiRequest(`/likes/${noteId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  // Socket.IO connection
  useEffect(() => {
    const newSocket = io('http://localhost:3000');

    newSocket.on('new-note', (note: Note) => {
      queryClient.setQueryData(['notes'], (oldNotes: Note[] = []) => [
        note,
        ...oldNotes,
      ]);
    });

    newSocket.on('delete-note', (noteId: string) => {
      queryClient.setQueryData(['notes'], (oldNotes: Note[] = []) =>
        oldNotes.filter((note) => note.id !== noteId)
      );
    });

    newSocket.on('note-liked', (data: NoteLikedEvent) => {
      // Update the likes count and add the new like
      queryClient.setQueryData(['notes'], (oldNotes: Note[] = []) =>
        oldNotes.map((note) =>
          note.id === data.noteId
            ? {
                ...note,
                likesCount: note.likesCount + 1,
                likes: [data.like, ...note.likes],
                isLikedByCurrentUser: user
                  ? data.like.user.id === user.id
                  : false,
              }
            : note
        )
      );
    });

    newSocket.on('note-unliked', (data: NoteUnlikedEvent) => {
      // Update the likes count and remove the like
      queryClient.setQueryData(['notes'], (oldNotes: Note[] = []) =>
        oldNotes.map((note) =>
          note.id === data.noteId
            ? {
                ...note,
                likesCount: note.likesCount - 1,
                likes: note.likes.filter((like) => like.userId !== data.userId),
                isLikedByCurrentUser: user
                  ? data.userId === user.id
                    ? false
                    : note.isLikedByCurrentUser
                  : false,
              }
            : note
        )
      );
    });

    return () => {
      newSocket.disconnect();
    };
  }, [queryClient, user]);

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNoteContent.trim()) {
      createNoteMutation.mutate({ content: newNoteContent.trim() });
    }
  };

  const handleDeleteNote = (noteId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Želite li sigurno obrisati ovu bilješku?')) {
      deleteNoteMutation.mutate(noteId);
    }
  };

  return {
    notes,
    notesLoading,
    newNoteContent,
    setNewNoteContent,
    createNoteMutation,
    deleteNoteMutation,
    likeNoteMutation,
    unlikeNoteMutation,
    handleSubmitNote,
    handleDeleteNote,
  };
}
