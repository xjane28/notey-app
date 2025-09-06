import React, { useState } from 'react';
import { User, Trash2, Heart } from 'lucide-react';
import type { Note } from '../lib/types';
import Button from './Button';
import LikesModal from './LikesModal';

interface NoteCardProps {
  note: Note;
  onDelete?: (noteId: string, e: React.MouseEvent) => void;
  onLike?: (noteId: string) => void;
  onUnlike?: (noteId: string) => void;
  showDelete?: boolean;
  deleteDisabled?: boolean;
  likeDisabled?: boolean;
}

export default function NoteCard({
  note,
  onDelete,
  onLike,
  onUnlike,
  showDelete = false,
  deleteDisabled = false,
  likeDisabled = false,
}: NoteCardProps) {
  const [isLikesModalOpen, setIsLikesModalOpen] = useState(false);

  const handleLikeClick = () => {
    if (note.isLikedByCurrentUser) {
      onUnlike?.(note.id);
    } else {
      onLike?.(note.id);
    }
  };

  const handleLikesCountClick = () => {
    if (note.likesCount > 0) {
      setIsLikesModalOpen(true);
    }
  };
  return (
    <article className='home-note-card'>
      <div className='home-note-header'>
        <div className='home-user-avatar'>
          {note.user.profilePic ? (
            <img
              src={note.user.profilePic}
              alt={`${note.user.name}'s avatar`}
              className='home-avatar-img'
            />
          ) : (
            <div className='home-avatar-placeholder'>
              <User size={20} />
            </div>
          )}
        </div>
        <div className='home-user-info'>
          <h3 className='home-user-name'>{note.user.name}</h3>
          <time className='home-note-time'>
            {new Date(note.createdAt).toLocaleString()}
          </time>
        </div>
      </div>
      <div className='home-note-content'>
        <p>{note.content}</p>
      </div>

      <div className='home-note-actions'>
        <div className='like-section'>
          <button
            className={`like-btn ${note.isLikedByCurrentUser ? 'liked' : ''}`}
            onClick={handleLikeClick}
            disabled={likeDisabled}
            type='button'
          >
            <Heart size={16} />
          </button>
          {note.likesCount > 0 && (
            <span
              className='likes-count'
              onClick={handleLikesCountClick}
              onKeyDown={(e) => e.key === 'Enter' && handleLikesCountClick()}
            >
              {note.likesCount}
            </span>
          )}
        </div>

        {showDelete && onDelete && (
          <div className='delete-section'>
            <Button
              leftIcon={Trash2}
              variant='ghost'
              size='sm'
              className='delete-btn icon-only'
              onClick={(e) => onDelete(note.id, e)}
              disabled={deleteDisabled}
            />
          </div>
        )}
      </div>

      <LikesModal
        isOpen={isLikesModalOpen}
        onClose={() => setIsLikesModalOpen(false)}
        likes={note.likes}
      />
    </article>
  );
}
