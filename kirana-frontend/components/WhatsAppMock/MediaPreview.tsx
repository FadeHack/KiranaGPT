'use client';

import { useEffect } from 'react';

interface MediaPreviewProps {
  imageUrl: string;
  onClose: () => void;
}

export default function MediaPreview({ imageUrl, onClose }: MediaPreviewProps) {
  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div
      className="media-preview-overlay"
      onClick={onClose}
    >
      <button
        className="media-preview-close"
        onClick={onClose}
        aria-label="Close preview"
      >
        ✕
      </button>

      <img
        src={imageUrl}
        alt="Full size preview"
        className="media-preview-image"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
