import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';

const IDLE_DELAY_MS = 2000;

/**
 * Shows controls while the pointer moves over them and for a moment when
 * playback pauses, then hides them once the pointer rests or leaves.
 */
export const useControlsVisibility = (
  isPlaying: boolean,
  idleDelay = IDLE_DELAY_MS,
) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number>();
  const wasPlayingRef = useRef(isPlaying);

  const clearIdleTimeout = () => window.clearTimeout(timeoutRef.current);

  const show = useCallback(() => {
    setIsVisible(true);
    clearIdleTimeout();
    timeoutRef.current = window.setTimeout(
      () => setIsVisible(false),
      idleDelay,
    );
  }, [idleDelay]);

  const hide = useCallback(() => {
    clearIdleTimeout();
    setIsVisible(false);
  }, []);

  useEffect(() => {
    if (wasPlayingRef.current === isPlaying) return;
    wasPlayingRef.current = isPlaying;
    if (isPlaying) {
      hide();
    } else {
      show();
    }
  }, [isPlaying, show, hide]);

  useEffect(() => clearIdleTimeout, []);

  // A finger lifting off also fires pointerleave: only a mouse leaving hides.
  const hideOnMouseLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') hide();
  };

  return {
    isVisible,
    show,
    activityProps: { onPointerMove: show, onPointerLeave: hideOnMouseLeave },
  };
};
