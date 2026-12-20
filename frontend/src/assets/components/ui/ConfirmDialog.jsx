import { useEffect, useRef } from 'react';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import './ui.css';

export default function ConfirmDialog({ title, message, confirmLabel = 'Confirm', icon = 'logout', onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onCancel();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
        <div className="modal__icon"><Icon name={icon} size={18} /></div>
        <h2 id="dlg-title">{title}</h2>
        <p>{message}</p>
        <div className="modal__actions">
          <button ref={cancelRef} type="button" className="btn btn--ghost btn--md" onClick={onCancel}>Cancel</button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
