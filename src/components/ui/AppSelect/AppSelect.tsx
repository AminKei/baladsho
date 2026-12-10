
import { Select } from "antd";
import type { SelectProps } from "antd";

import "./AppSelect.css";

interface AppSelectProps extends SelectProps {
  label?: string;
  error?: string;
}

function AppSelect({
  label,
  error,
  id,
  className = "",
  ...props
}: AppSelectProps) {
  return (
    <div className="app-select">
      {label && (
        <label className="app-select__label" htmlFor={id}>
          {label}
        </label>
      )}

      <Select
        {...props}
        id={id}
        status={error ? "error" : props.status}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`app-select__field ${className}`.trim()}
      />

      {error && (
        <span
          id={`${id}-error`}
          className="app-select__error"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default AppSelect;
