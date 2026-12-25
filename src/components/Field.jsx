import { useId } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';

// A labelled input, select or textarea with its error message wired up for
// screen readers. Pass <option>s as children for a select.
export default function Field({ as: Control = 'input', label, error, optional = false, className = '', children, ...props }) {
  const { t } = useLanguage();
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> {t.form.optional}</span>}
      </label>
      <Control
        id={id}
        className="field"
        aria-required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {children}
      </Control>
      {error && <p id={errorId} className="mt-1.5 text-sm font-medium text-nonveg">{error}</p>}
    </div>
  );
}
