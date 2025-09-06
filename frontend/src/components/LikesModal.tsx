import Modal from './Modal';
import type { Like } from '../lib/types';

interface LikesModalProps {
  isOpen: boolean;
  onClose: () => void;
  likes: Like[];
  isLoading?: boolean;
}

export default function LikesModal({
  isOpen,
  onClose,
  likes,
  isLoading = false,
}: LikesModalProps) {
  const renderLikesList = () => {
    if (isLoading) {
      return <div className='likes-loading'>Učitavanje...</div>;
    }

    // You can theoretically reach this if a modal is open and the socket emits an unlike of a post
    if (likesArray.length === 0) {
      return (
        <div className='likes-empty'>
          <p>Nikome se još ne sviđa ova bilješka.</p>
        </div>
      );
    }

    return (
      <div className='likes-list'>
        {likesArray.map((like) => (
          <div key={like.id} className='like-item'>
            <div className='like-user-avatar'>
              {like.user.profilePic ? (
                <img
                  src={like.user.profilePic}
                  alt={`${like.user.name}'s avatar`}
                  className='like-avatar-img'
                />
              ) : (
                <div className='like-avatar-placeholder'>
                  {like.user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className='like-user-info'>
              <span className='like-user-name'>{like.user.name}</span>
              <time className='like-timestamp'>
                {new Date(like.createdAt).toLocaleDateString('hr-HR', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </time>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const likesArray = likes || [];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Oznake se sviđa mi se (${likesArray.length})`}
      size='sm'
    >
      {renderLikesList()}
    </Modal>
  );
}
