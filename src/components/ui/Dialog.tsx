import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/** Built on the native <dialog>, which provides focus trapping and Escape to close. */
export function Dialog({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // Backdrop click is a pointer shortcut; keyboard users have Escape and the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto w-[min(30rem,calc(100vw-2rem))] rounded-2xl bg-white p-0 text-ink shadow-lift backdrop:bg-ink/60"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="title text-xl">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-m-2 rounded-lg p-2 text-muted hover:bg-paper hover:text-ink">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-ink-soft">{children}</div>
      </div>
    </dialog>
  );
}
