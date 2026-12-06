import { buttonClass } from "@/components/ui/Button";

type SubmitButtonProps = { label: string; sending: string; pending: boolean };

/**
 * The form's yellow button. Both labels share one grid cell (.btn-label), so the button keeps the
 * width of the longer one and "Sending…" never changes its size. While pending it stays yellow,
 * the cursor is `progress` and aria-disabled keeps focus on it (a real `disabled` would drop focus
 * to the page); the form's onSubmit guard stops a second submit.
 */
export function SubmitButton({ label, sending, pending }: SubmitButtonProps) {
  return (
    <button type="submit" className={buttonClass()} aria-disabled={pending || undefined}>
      <span className="btn-label">
        <span aria-hidden={pending || undefined}>{label}</span>
        <span aria-hidden={!pending || undefined}>{sending}</span>
      </span>
    </button>
  );
}
