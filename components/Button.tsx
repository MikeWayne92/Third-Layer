"use client";

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary";
}

export function Button({
  children,
  onClick,
  href,
  className = "",
  variant = "primary",
}: ButtonProps) {
  const baseStyles =
    "px-8 py-3 font-semibold uppercase tracking-wide text-sm transition-all duration-200";

  const variantStyles = {
    primary: "bg-[#495057] text-[#ADB5BD] hover:bg-[#5a6268]",
    secondary: "border border-[#495057] text-[#ADB5BD] hover:bg-[#495057] hover:bg-opacity-10",
  };

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
}
