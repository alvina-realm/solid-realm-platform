import { formatTime } from './formatTime';
import { PauseIcon, PlayIcon } from './PlayerIcons';
import SeekBar from './SeekBar';
import type { MediaPlayerControls } from './useMediaPlayer';

interface MobileAudioControlsProps
  extends Pick<
    MediaPlayerControls,
    'isPlaying' | 'currentTime' | 'duration' | 'togglePlay' | 'seek'
  > {
  title: string;
  artist?: string | null;
}

/** Mobile layout: a large play button beside the title and the seek bar. */
export default function MobileAudioControls({
  title,
  artist,
  isPlaying,
  currentTime,
  duration,
  togglePlay,
  seek,
}: MobileAudioControlsProps) {
  return (
    <div className="mobile-audio-controls">
      <button
        type="button"
        className="mobile-audio-controls__play"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="mobile-audio-controls__info">
        <p className="mobile-audio-controls__title">
          {title}
          {artist && (
            <span className="mobile-audio-controls__artist"> · {artist}</span>
          )}
        </p>
        <SeekBar currentTime={currentTime} duration={duration} seek={seek} />
        <p className="mobile-audio-controls__times">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </p>
      </div>
    </div>
  );
}
