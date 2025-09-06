import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className = '',
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        overlayRef.current &&
        overlayRef.current === event.target &&
        !modalRef.current?.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalContent = (
    <div ref={overlayRef} className='modal-overlay'>
      <div
        ref={modalRef}
        className={`modal-content modal-${size} ${className}`}
      >
        <div className='modal-header'>
          <h2 className='modal-title'>{title}</h2>

          <button className='modal-close-btn' onClick={onClose} type='button'>
            <X size={20} />
          </button>
        </div>

        <div className='modal-body'>{children}</div>
      </div>
    </div>
  );

  // Use portal to render modal at the end of document body
  return createPortal(modalContent, document.body);
}
