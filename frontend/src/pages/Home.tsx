import { useAuth } from '../contexts/AuthContext';
import { Send } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/Button';
import CharCounter from '../components/CharCounter';
import NoteCard from '../components/NoteCard';
import { useNotes } from '../hooks/useNotes';
import type { Note } from '../lib/types';

export default function HomePage() {
  const { user } = useAuth();
  const {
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
  } = useNotes();

  return (
    <div className='home-page-container'>
      <Header title='Notey' />
      <main className='home-main'>
        <div className='home-content-wrapper'>
          <section className='home-post-section'>
            <form className='home-note-form' onSubmit={handleSubmitNote}>
              <textarea
                className='home-note-textarea'
                placeholder='Što ti je na umu?'
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                maxLength={500}
                rows={3}
              />
              <div className='home-form-footer'>
                <CharCounter
                  current={newNoteContent.length}
                  max={500}
                  className='home-char-count'
                />
                <Button
                  leftIcon={Send}
                  loading={createNoteMutation.isPending}
                  disabled={!newNoteContent.trim()}
                  type='submit'
                >
                  {createNoteMutation.isPending ? 'Objavljivanje...' : 'Objavi'}
                </Button>
              </div>
            </form>
          </section>
          <section className='home-notes-section'>
            {notesLoading ? (
              <div className='home-loading'>Učitavanje bilješki...</div>
            ) : notes.length === 0 ? (
              <div className='home-empty-state'>
                <p>Još nema bilješki. Budi prvi koji će nešto objaviti!</p>
              </div>
            ) : (
              <div className='home-notes-list'>
                {notes.map((note: Note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={handleDeleteNote}
                    onLike={likeNoteMutation.mutate}
                    onUnlike={unlikeNoteMutation.mutate}
                    showDelete={user?.id === note.userId}
                    deleteDisabled={deleteNoteMutation.isPending}
                    likeDisabled={
                      likeNoteMutation.isPending || unlikeNoteMutation.isPending
                    }
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
