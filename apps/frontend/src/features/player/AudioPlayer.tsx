import PlayerControls from './PlayerControls';
import { useMediaPlayer } from './useMediaPlayer';
import type { MediaPlayerProps } from './MediaPlayer';

export default function AudioPlayer({ src, title }: Pick<MediaPlayerProps, 'src' | 'title'>) {
  const { mediaProps, ...controls } = useMediaPlayer<HTMLAudioElement>();

  return (
    <div>
      <audio {...mediaProps} src={src} preload="metadata" />
      <PlayerControls title={title} {...controls} />
    </div>
  );
}
