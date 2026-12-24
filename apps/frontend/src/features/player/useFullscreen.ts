import { useCallback, useEffect, useRef, useState } from 'react';

export const useFullscreen = <T extends HTMLElement>() => {
  const elementRef = useRef<T>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(document.fullscreenEnabled);
    const syncState = () =>
      setIsFullscreen(document.fullscreenElement === elementRef.current);
    document.addEventListener('fullscreenchange', syncState);
    return () => document.removeEventListener('fullscreenchange', syncState);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void elementRef.current?.requestFullscreen();
    }
  }, []);

  return { elementRef, isFullscreen, isSupported, toggleFullscreen };
};
