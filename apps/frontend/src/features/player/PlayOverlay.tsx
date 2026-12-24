import { PauseIcon, PlayIcon } from './PlayerIcons';

export default function PlayOverlay({ isPlaying }: { isPlaying: boolean }) {
  return (
    <span className="play-overlay" aria-hidden="true">
      {isPlaying ? <PauseIcon /> : <PlayIcon />}
    </span>
  );
}
