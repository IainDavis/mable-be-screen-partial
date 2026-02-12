import type { ButtonHTMLAttributes } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      data-variant={variant}
      style={{
        padding: "10px 16px",
        borderRadius: 10,
        border: "1px solid",
        borderColor: variant === "primary" ? "#111827" : "#cbd5f5",
        background: variant === "primary" ? "#111827" : "#ffffff",
        color: variant === "primary" ? "#ffffff" : "#111827",
        fontWeight: 600,
        cursor: "pointer"
      }}
    />
  );
}
