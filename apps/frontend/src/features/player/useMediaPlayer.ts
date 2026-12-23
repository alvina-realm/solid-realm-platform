import { useCallback, useEffect, useRef, useState } from 'react';

export const useMediaPlayer = <T extends HTMLMediaElement>() => {
  const mediaRef = useRef<T>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);

  // A server-rendered element can load its metadata before React attaches
  // the event handlers, so read the current values once on mount.
  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;
    if (media.readyState >= HTMLMediaElement.HAVE_METADATA) {
      setDuration(media.duration);
    }
    setIsMuted(media.muted);
    setVolumeState(media.volume);
    setIsPlaying(!media.paused);
  }, []);

  const togglePlay = useCallback(() => {
    const media = mediaRef.current;
    if (!media) return;
    if (media.paused) {
      void media.play();
    } else {
      media.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    const media = mediaRef.current;
    if (!media) return;
    media.currentTime = time;
    setCurrentTime(time);
  }, []);

  const toggleMute = useCallback(() => {
    const media = mediaRef.current;
    if (!media) return;
    media.muted = !media.muted;
  }, []);

  const setVolume = useCallback((value: number) => {
    const media = mediaRef.current;
    if (!media) return;
    media.volume = value;
    media.muted = value === 0;
  }, []);

  const syncVolume = () => {
    const media = mediaRef.current;
    if (!media) return;
    setIsMuted(media.muted);
    setVolumeState(media.volume);
  };

  const mediaProps = {
    ref: mediaRef,
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
    onEnded: () => setIsPlaying(false),
    onTimeUpdate: () => setCurrentTime(mediaRef.current?.currentTime ?? 0),
    onLoadedMetadata: () => setDuration(mediaRef.current?.duration ?? 0),
    onDurationChange: () => setDuration(mediaRef.current?.duration ?? 0),
    onVolumeChange: syncVolume,
  };

  return {
    mediaProps,
    isPlaying,
    isMuted,
    currentTime,
    duration,
    volume,
    togglePlay,
    seek,
    toggleMute,
    setVolume,
  };
};

export type MediaPlayerControls = Omit<
  ReturnType<typeof useMediaPlayer>,
  'mediaProps'
>;
