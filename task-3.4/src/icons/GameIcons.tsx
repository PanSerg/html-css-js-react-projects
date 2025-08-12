import React from "react";

export const XIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 70,
  color = "#f9a826",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    stroke={color}
    strokeWidth="17"
    strokeLinecap="round"
  >
    <line x1="20" y1="20" x2="80" y2="80" />
    <line x1="80" y1="20" x2="20" y2="80" />
  </svg>
);

export const OIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 70,
  color = "#f9a826",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    stroke={color}
    strokeWidth="17"
  >
    <circle cx="50" cy="50" r="30" />
  </svg>
);
