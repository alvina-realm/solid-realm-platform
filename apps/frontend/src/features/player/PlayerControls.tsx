import { formatTime } from './formatTime';
import {
  EnterFullscreenIcon,
  ExitFullscreenIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  VolumeIcon,
} from './PlayerIcons';
import type { MediaPlayerControls } from './useMediaPlayer';

interface FullscreenControl {
  isFullscreen: boolean;
  toggleFullscreen: () => void;
}

interface PlayerControlsProps extends MediaPlayerControls {
  title: string;
  fullscreen?: FullscreenControl;
}

export default function PlayerControls({
  title,
  fullscreen,
  isPlaying,
  isMuted,
  currentTime,
  duration,
  togglePlay,
  seek,
  toggleMute,
}: PlayerControlsProps) {
  return (
    <div className="player-controls">
      <button
        type="button"
        className="player-button"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="player-time">{formatTime(currentTime)}</span>
      <input
        type="range"
        className="player-range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={Math.min(currentTime, duration || 0)}
        onChange={(event) => seek(Number(event.target.value))}
        disabled={!duration}
        aria-label="Seek"
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
      />
      <span className="player-time">{formatTime(duration)}</span>
      <button
        type="button"
        className="player-button"
        onClick={toggleMute}
        aria-label="Mute"
        aria-pressed={isMuted}
      >
        {isMuted ? <MutedIcon /> : <VolumeIcon />}
      </button>
      {fullscreen && (
        <button
          type="button"
          className="player-button"
          onClick={fullscreen.toggleFullscreen}
          aria-label="Fullscreen"
          aria-pressed={fullscreen.isFullscreen}
        >
          {fullscreen.isFullscreen ? (
            <ExitFullscreenIcon />
          ) : (
            <EnterFullscreenIcon />
          )}
        </button>
      )}
    </div>
  );
}
