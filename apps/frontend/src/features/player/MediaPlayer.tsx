'use client';

import type { ReactNode } from 'react';
import type { AssetType } from '@/lib/types/assets.types';
import AudioPlayer from './AudioPlayer';
import VideoPlayer from './VideoPlayer';

export interface MediaPlayerProps {
  src: string;
  type: AssetType;
  title: string;
  poster?: string;
  autoPlay?: boolean;
  cover?: ReactNode;
  artist?: string | null;
}

export default function MediaPlayer({ type, ...props }: MediaPlayerProps) {
  return type === 'VIDEO' ? (
    <VideoPlayer {...props} />
  ) : (
    <AudioPlayer
      src={props.src}
      title={props.title}
      cover={props.cover}
      artist={props.artist}
    />
  );
}
