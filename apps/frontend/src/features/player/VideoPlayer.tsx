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
  const { isVisible, activityProps } = useControlsVisibility(
    controls.isPlaying,
  );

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
          onClick={controls.togglePlay}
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
