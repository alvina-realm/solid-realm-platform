import { useRef } from 'react';
import PlayerControls from './PlayerControls';
import { useFullscreen } from './useFullscreen';
import { useMediaPlayer } from './useMediaPlayer';
import { usePictureInPicture } from './usePictureInPicture';
import { useControlsVisibility } from './useControlsVisibility';
import type { MediaPlayerProps } from './MediaPlayer';
import PlayOverlay from './PlayOverlay';

export default function VideoPlayer({
  src,
  title,
  poster,
  autoPlay,
}: Omit<MediaPlayerProps, 'type'>) {
  const { mediaProps, ...controls } = useMediaPlayer<HTMLVideoElement>();
  const { elementRef, isSupported, isFullscreen, toggleFullscreen } =
    useFullscreen<HTMLDivElement>();
  const pictureInPicture = usePictureInPicture(mediaProps.ref);
  const { isVisible, show, activityProps } = useControlsVisibility(
    controls.isPlaying,
  );
  const lastPointerTypeRef = useRef<string>();

  // On touch screens a tap reveals the controls; pausing uses the button.
  const handleVideoClick = () => {
    if (lastPointerTypeRef.current === 'touch') {
      show();
    } else {
      controls.togglePlay();
    }
  };

  return (
    <div
      ref={elementRef}
      className="player-frame"
      data-controls={isVisible ? 'visible' : 'hidden'}
      {...activityProps}
    >
      <div className="player-frame__media">
        <video
          {...mediaProps}
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          playsInline
          preload="metadata"
          onPointerDown={(event) => {
            lastPointerTypeRef.current = event.pointerType;
          }}
          onClick={handleVideoClick}
          className="player-video"
        />
        <PlayOverlay isPlaying={controls.isPlaying} />
      </div>
      <div className="player-frame__controls">
        <PlayerControls
          title={title}
          fullscreen={
            isSupported ? { isFullscreen, toggleFullscreen } : undefined
          }
          pictureInPicture={
            pictureInPicture.isSupported ? pictureInPicture : undefined
          }
          {...controls}
        />
      </div>
    </div>
  );
}
