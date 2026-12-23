'use client';

import Image from 'next/image';
import { useState, type MouseEvent } from 'react';
import { DEFAULT_THUMBNAILS } from '@/lib/constants/assets.constants';
import { useDisclosure } from '@/lib/hooks/useDisclosure';
import { useNativeDialog } from '@/lib/hooks/useNativeDialog';
import MediaPlayer from './MediaPlayer';
import { CloseIcon } from './PlayerIcons';
import PlayOverlay from './PlayOverlay';

// Same breakpoint as Tailwind's `md`: below it, videos play in the page.
const LIGHTBOX_QUERY = '(min-width: 768px)';

interface VideoLightboxProps {
  src: string;
  title: string;
  poster?: string;
}

export default function VideoLightbox({
  src,
  title,
  poster,
}: VideoLightboxProps) {
  const { isOpen, open, close } = useDisclosure();
  const dialogRef = useNativeDialog(isOpen);
  const [isPlayingInline, setIsPlayingInline] = useState(false);

  const play = () => {
    if (window.matchMedia(LIGHTBOX_QUERY).matches) {
      open();
    } else {
      setIsPlayingInline(true);
    }
  };

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  if (isPlayingInline) {
    return (
      <MediaPlayer
        type="VIDEO"
        src={src}
        title={title}
        poster={poster}
        autoPlay
      />
    );
  }

  return (
    <>
      <button
        type="button"
        className="video-lightbox__preview"
        onClick={play}
        aria-label={`Play ${title}`}
      >
        <Image
          src={poster ?? DEFAULT_THUMBNAILS.widescreen.VIDEO}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 75vw, 100vw"
          className="object-cover"
        />
        <PlayOverlay isPlaying={false} />
      </button>
      <dialog
        ref={dialogRef}
        className="video-lightbox"
        aria-label={title}
        onClose={close}
        onClick={closeOnBackdropClick}
      >
        <button
          type="button"
          className="video-lightbox__close"
          onClick={close}
          aria-label="Close"
        >
          <CloseIcon />
        </button>
        {isOpen && (
          <MediaPlayer
            type="VIDEO"
            src={src}
            title={title}
            poster={poster}
            autoPlay
          />
        )}
      </dialog>
    </>
  );
}
