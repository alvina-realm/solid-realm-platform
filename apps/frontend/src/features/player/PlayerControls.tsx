import { formatTime } from './formatTime';
import {
  EnterFullscreenIcon,
  ExitFullscreenIcon,
  PauseIcon,
  PictureInPictureIcon,
  PlayIcon,
} from './PlayerIcons';
import SeekBar from './SeekBar';
import VolumeControl from './VolumeControl';
import type { MediaPlayerControls } from './useMediaPlayer';

interface FullscreenControl {
  isFullscreen: boolean;
  toggleFullscreen: () => void;
}

interface PictureInPictureControl {
  isPictureInPicture: boolean;
  togglePictureInPicture: () => void;
}

interface PlayerControlsProps extends MediaPlayerControls {
  title: string;
  fullscreen?: FullscreenControl;
  pictureInPicture?: PictureInPictureControl;
}

export default function PlayerControls({
  title,
  fullscreen,
  pictureInPicture,
  isPlaying,
  isMuted,
  currentTime,
  duration,
  volume,
  togglePlay,
  seek,
  toggleMute,
  setVolume,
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
      <SeekBar currentTime={currentTime} duration={duration} seek={seek} />
      <span className="player-time">{formatTime(duration)}</span>
      <VolumeControl
        isMuted={isMuted}
        volume={volume}
        toggleMute={toggleMute}
        setVolume={setVolume}
      />
      {pictureInPicture && (
        <button
          type="button"
          className="player-button"
          onClick={pictureInPicture.togglePictureInPicture}
          aria-label="Picture in picture"
          aria-pressed={pictureInPicture.isPictureInPicture}
        >
          <PictureInPictureIcon />
        </button>
      )}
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
