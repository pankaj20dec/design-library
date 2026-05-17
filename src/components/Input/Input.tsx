import type { InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          className="font-sans text-sm font-medium text-neutral-700"
          htmlFor={inputId}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          "h-10 w-full rounded-md border border-neutral-200 bg-neutral-0 px-3 font-sans text-base text-neutral-900",
          "placeholder:text-neutral-500",
          "transition-[border-color,box-shadow] duration-150 ease-in-out",
          "hover:border-neutral-500",
          "focus:border-primary-500 focus:outline-none focus:ring-[3px] focus:ring-primary-100",
          "disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:opacity-70",
          error &&
            "border-danger-500 focus:border-danger-500 focus:ring-danger-500/15",
          className,
        )}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        {...props}
      />
      {error && (
        <span
          id={`${inputId}-error`}
          className="text-xs text-danger-500"
          role="alert"
        >
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={`${inputId}-hint`} className="text-xs text-neutral-500">
          {hint}
        </span>
      )}
    </div>
  );
}
