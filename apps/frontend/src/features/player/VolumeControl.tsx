import { MutedIcon, VolumeIcon } from './PlayerIcons';

interface VolumeControlProps {
  isMuted: boolean;
  volume: number;
  toggleMute: () => void;
  setVolume: (value: number) => void;
}

export default function VolumeControl({
  isMuted,
  volume,
  toggleMute,
  setVolume,
}: VolumeControlProps) {
  return (
    <div className="volume-control">
      <button
        type="button"
        className="player-button"
        onClick={toggleMute}
        aria-label="Mute"
        aria-pressed={isMuted}
      >
        {isMuted ? <MutedIcon /> : <VolumeIcon />}
      </button>
      <input
        type="range"
        className="player-range volume-control__slider"
        min={0}
        max={1}
        step={0.05}
        value={isMuted ? 0 : volume}
        onChange={(event) => setVolume(Number(event.target.value))}
        aria-label="Volume"
      />
    </div>
  );
}
