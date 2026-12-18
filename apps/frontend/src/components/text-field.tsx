import { useId, type ComponentProps } from "react";
import { fieldClasses } from "./field-styles";

interface TextFieldProps extends ComponentProps<"input"> {
  label: string;
  error?: string;
}

export function TextField({
  label,
  error,
  className = "",
  ...props
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClasses(Boolean(error), className)}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
