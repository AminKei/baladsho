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
        className={`app-input__field ${className}`}
      />

      {error && (
        <span className="app-input__error">
          {error}
        </span>
      )}
    </div>
  );
}

export default AppInput;