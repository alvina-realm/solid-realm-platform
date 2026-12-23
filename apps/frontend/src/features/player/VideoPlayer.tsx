import PlayerControls from './PlayerControls';
import { useFullscreen } from './useFullscreen';
import { useMediaPlayer } from './useMediaPlayer';
import { useControlsVisibility } from './useControlsVisibility';
import type { MediaPlayerProps } from './MediaPlayer';

export default function VideoPlayer({
  src,
  title,
  poster,
  autoPlay,
}: Omit<MediaPlayerProps, 'type'>) {
  const { mediaProps, ...controls } = useMediaPlayer<HTMLVideoElement>();
  const { elementRef, isSupported, isFullscreen, toggleFullscreen } =
    useFullscreen<HTMLDivElement>();
  const bar = useControlsVisibility(controls.isPlaying);

  return (
    <div
      ref={elementRef}
      className="player-frame"
      data-bar={bar.isVisible ? 'visible' : 'hidden'}
    >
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
      <div className="player-controls--overlay" {...bar.activityProps}>
        <PlayerControls
          title={title}
          fullscreen={
            isSupported ? { isFullscreen, toggleFullscreen } : undefined
          }
          {...controls}
        />
      </div>
    </div>
  );
}
