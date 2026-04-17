import type { ChangeEvent } from 'react';
import { cn } from '../../lib/cn';

type ModalFieldProps = {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  textarea?: boolean;
  error?: string;
};

export function ModalField({
  label,
  name,
  value,
  placeholder,
  onChange,
  textarea = false,
  error,
}: ModalFieldProps) {
  const baseClassName =
    'w-full rounded-2xl border bg-slate-50/80 px-4 py-3.5 text-sm outline-none transition-all duration-300 focus:border-sky-300 focus:bg-white focus:shadow-[0_0_0_4px_rgba(56,189,248,0.08)]';

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor={name}>
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className={cn(
            baseClassName,
            error ? 'border-rose-200 bg-rose-50/70' : 'border-slate-200',
          )}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className={cn(
            baseClassName,
            error ? 'border-rose-200 bg-rose-50/70' : 'border-slate-200',
          )}
        />
      )}
      {error ? <div className="mt-2 text-xs text-rose-500">{error}</div> : null}
    </div>
  );
}
