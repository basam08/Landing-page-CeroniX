"use client";

import type { ReactNode } from "react";

/** Botón de envío que pide confirmación antes de borrar algo */
export default function ConfirmButton({
  message,
  className,
  label,
  children,
}: {
  message: string;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
