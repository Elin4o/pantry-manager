import { useId, type ComponentProps } from "react";
import { fieldClasses } from "./field-styles";

interface SelectFieldProps extends ComponentProps<"select"> {
  label: string;
  error?: string;
}

export function SelectField({
  label,
  error,
  className = "",
  children,
  ...props
}: SelectFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClasses(Boolean(error), className)}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
