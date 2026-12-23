import PlayerControls from './PlayerControls';
import { useMediaPlayer } from './useMediaPlayer';
import { useControlsVisibility } from './useControlsVisibility';
import type { MediaPlayerProps } from './MediaPlayer';
import PlayOverlay from './PlayOverlay';

export default function AudioPlayer({
  src,
  title,
  cover,
}: Pick<MediaPlayerProps, 'src' | 'title' | 'cover'>) {
  const { mediaProps, ...controls } = useMediaPlayer<HTMLAudioElement>();
  const ring = useControlsVisibility(controls.isPlaying);

  return (
    <div>
      {cover && (
        <div
          className="audio-cover"
          data-ring={ring.isVisible ? 'visible' : 'hidden'}
          {...ring.activityProps}
        >
          {cover}
          {/* Pointer shortcut only: the controls below carry the same action
              for keyboard and screen reader users. */}
          <button
            type="button"
            className="audio-cover__toggle"
            onClick={controls.togglePlay}
            tabIndex={-1}
            aria-hidden="true"
          >
            <PlayOverlay isPlaying={controls.isPlaying} />
          </button>
        </div>
      )}
      <audio {...mediaProps} src={src} preload="metadata" />
      <PlayerControls title={title} {...controls} />
    </div>
  );
}
