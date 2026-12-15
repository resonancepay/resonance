import { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  // Shown right after the label, e.g. an info icon with a tooltip.
  labelSuffix?: ReactNode;
  required?: boolean;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  leftSlot?: ReactNode;
  mutedType?: boolean;
  variant2?: boolean;
}
