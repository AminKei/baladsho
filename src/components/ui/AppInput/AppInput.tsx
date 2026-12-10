
import { Input } from "antd";
import type { InputProps } from "antd";

import "./AppInput.css";

interface AppInputProps extends InputProps {
  label?: string;
  error?: string;
}

function AppInput({
  label,
  error,
  className = "",
  id,
  ...props
}: AppInputProps) {
  return (
    <div className="app-input">
      {label && (
        <label className="app-input__label" htmlFor={id}>
          {label}
        </label>
      )}

      <Input
        {...props}
        id={id}
        status={error ? "error" : props.status}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`app-input__field ${className}`.trim()}
      />

      {error && (
        <span
          id={`${id}-error`}
          className="app-input__error"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default AppInput;
