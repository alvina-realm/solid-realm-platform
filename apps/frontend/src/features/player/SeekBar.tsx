import { formatTime } from './formatTime';

interface SeekBarProps {
  currentTime: number;
  duration: number;
  seek: (time: number) => void;
}

export default function SeekBar({ currentTime, duration, seek }: SeekBarProps) {
  return (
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
  );
}
