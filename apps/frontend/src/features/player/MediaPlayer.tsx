'use client';

import type { AssetType } from '@/lib/types/assets.types';
import AudioPlayer from './AudioPlayer';
import VideoPlayer from './VideoPlayer';

export interface MediaPlayerProps {
  src: string;
  type: AssetType;
  title: string;
  poster?: string;
  autoPlay?: boolean;
}

export default function MediaPlayer({ type, ...props }: MediaPlayerProps) {
  return type === 'VIDEO' ? (
    <VideoPlayer {...props} />
  ) : (
    <AudioPlayer src={props.src} title={props.title} />
  );
}
