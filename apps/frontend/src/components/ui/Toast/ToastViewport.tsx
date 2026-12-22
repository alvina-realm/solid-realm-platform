import { cx } from '@/lib/utils/cx';
import type { Toast, ToastTone } from './toast.types';

const TONE_CLASSES = {
  success: 'toast--success',
  error: 'toast--error',
} as const satisfies Record<ToastTone, string>;

interface ToastViewportProps {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div role="status" aria-live="polite" className="toast-viewport">
      {toasts.map(({ id, message, tone }) => (
        <div key={id} className={cx('toast', TONE_CLASSES[tone])}>
          <p>{message}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            className="toast__dismiss"
            onClick={() => onDismiss(id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
