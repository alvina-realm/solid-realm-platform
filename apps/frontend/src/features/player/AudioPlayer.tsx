import MobileAudioControls from './MobileAudioControls';
import PlayerControls from './PlayerControls';
import { useMediaPlayer } from './useMediaPlayer';
import { useControlsVisibility } from './useControlsVisibility';
import type { MediaPlayerProps } from './MediaPlayer';
import PlayOverlay from './PlayOverlay';

export default function AudioPlayer({
  src,
  title,
  cover,
  artist,
}: Pick<MediaPlayerProps, 'src' | 'title' | 'cover' | 'artist'>) {
  const { mediaProps, ...controls } = useMediaPlayer<HTMLAudioElement>();
  const { isVisible, activityProps } = useControlsVisibility(
    controls.isPlaying,
  );
  const progress = controls.duration
    ? controls.currentTime / controls.duration
    : 0;

  return (
    <div
      className="audio-player"
      data-controls={isVisible ? 'visible' : 'hidden'}
      {...activityProps}
    >
      {cover && (
        <div className="audio-cover">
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
      <div className="audio-controls">
        <span className="audio-progress" aria-hidden="true">
          <span
            className="audio-progress__fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
        <PlayerControls title={title} {...controls} />
      </div>
      <MobileAudioControls title={title} artist={artist} {...controls} />
    </div>
  );
}
