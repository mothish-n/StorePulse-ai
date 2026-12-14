import { useId } from 'react';

interface Props<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  tone?: 'light' | 'onBlue';
}

/** Radio group styled as a segmented switch, so arrow keys work natively. */
export function SegmentedControl<T extends string>({ label, value, options, onChange, tone = 'light' }: Props<T>) {
  const name = useId();
  const shell = tone === 'light' ? 'bg-paper border-line' : 'bg-white/10 border-white/20';
  const idle = tone === 'light' ? 'text-ink-soft hover:text-ink' : 'text-white hover:bg-white/10';

  return (
    <fieldset className={`inline-flex max-w-full flex-wrap gap-1 rounded-lg border p-1 ${shell}`}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className={`relative cursor-pointer rounded-md px-3 py-1.5 text-sm font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-sun ${
            option.value === value ? 'bg-white text-ink shadow-sm' : idle
          }`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
