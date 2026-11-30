import type { ReactNode } from "react";
import { buttonStyles } from "./buttonStyles";
import type { ButtonVariant } from "./buttonStyles";

// DAY 2 RECAP: typed props with optional values and defaults.
interface ButtonProps {
  children: ReactNode; // the label
  variant?: ButtonVariant;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void; // function prop
}

function Button({ children, variant = "primary", type = "button", disabled = false, onClick }: ButtonProps) {
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={buttonStyles(variant)}>
      {children}
    </button>
  );
}

export default Button;