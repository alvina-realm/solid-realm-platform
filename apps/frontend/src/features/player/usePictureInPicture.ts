import { useCallback, useEffect, useState, type RefObject } from 'react';

export const usePictureInPicture = (
  videoRef: RefObject<HTMLVideoElement>,
) => {
  const [isSupported, setIsSupported] = useState(false);
  const [isPictureInPicture, setIsPictureInPicture] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    setIsSupported(
      document.pictureInPictureEnabled && !video.disablePictureInPicture,
    );

    const handleEnter = () => setIsPictureInPicture(true);
    const handleLeave = () => setIsPictureInPicture(false);
    video.addEventListener('enterpictureinpicture', handleEnter);
    video.addEventListener('leavepictureinpicture', handleLeave);
    return () => {
      video.removeEventListener('enterpictureinpicture', handleEnter);
      video.removeEventListener('leavepictureinpicture', handleLeave);
    };
  }, [videoRef]);

  const togglePictureInPicture = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (document.pictureInPictureElement) {
      void document.exitPictureInPicture();
    } else {
      void video.requestPictureInPicture();
    }
  }, [videoRef]);

  return { isSupported, isPictureInPicture, togglePictureInPicture };
};
