'use client';

import { useId, type MouseEvent, type ReactNode } from 'react';
import { useNativeDialog } from '@/lib/hooks/useNativeDialog';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

function ModalRoot({ isOpen, onClose, title, children }: ModalProps) {
  const dialogRef = useNativeDialog(isOpen);
  const titleId = useId();

  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="modal"
      onClose={onClose}
      onClick={closeOnBackdropClick}
    >
      <div className="modal__content">
        <h2 id={titleId} className="modal__title">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}

function ModalActions({ children }: { children: ReactNode }) {
  return <div className="modal__actions">{children}</div>;
}

export const Modal = Object.assign(ModalRoot, { Actions: ModalActions });
