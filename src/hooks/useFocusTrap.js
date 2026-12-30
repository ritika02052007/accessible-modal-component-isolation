import { useEffect, useRef } from 'react';

const SELECTOR = 'button:not(:disabled), input, textarea, [href], select';

/** Focuses the dialog on open, traps Tab, closes on Esc and restores focus. */
export default function useFocusTrap(isOpen, onClose) {
  const dialogRef = useRef(null);
  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.activeElement;
    dialogRef.current.querySelector(SELECTOR).focus();
    return () => previous.focus();
  }, [isOpen]);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') onClose();
    if (event.key !== 'Tab') return;
    const items = dialogRef.current.querySelectorAll(SELECTOR);
    const edge = event.shiftKey ? items[0] : items[items.length - 1];
    if (document.activeElement === edge) {
      event.preventDefault();
      items[event.shiftKey ? items.length - 1 : 0].focus();
    }
  };
  return { dialogRef, onKeyDown };
}
