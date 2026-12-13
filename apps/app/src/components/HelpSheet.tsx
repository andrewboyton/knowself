import { useEffect, useRef } from "react";

type Props = { open: boolean; onClose: () => void };

/**
 * "Need help now?" sheet. The wording and contact details MUST come from a qualified
 * clinical/safeguarding reviewer before launch. Do not write crisis copy here.
 */
export function HelpSheet({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="help-title"
      className="m-0 mt-auto w-full max-w-none rounded-t-3xl p-0 backdrop:bg-black/50 md:m-auto md:max-w-md md:rounded-3xl"
    >
      <div className="p-a">
        <div className="flex items-center justify-between">
          <h2 id="help-title" className="text-xl font-medium">
            Need help now?
          </h2>
          <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center text-2xl" aria-label="Close">
            ×
          </button>
        </div>
        <p className="mt-4 rounded-xl bg-grey-light p-4 text-ink-soft">
          [CRISIS SIGNPOSTING — CONTENT PENDING CLINICAL REVIEW]
        </p>
        <p className="mt-4 text-ink-soft">If you or someone else is in immediate danger, call 999.</p>
      </div>
    </dialog>
  );
}
