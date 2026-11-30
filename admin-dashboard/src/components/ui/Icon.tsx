import type { ReactNode } from "react";

// DAY 2 RECAP: a union type lists the allowed icon names, so a typo is a red underline.
export type IconName = "grid" | "users" | "sliders" | "logout" | "menu" | "search" | "arrowLeft";

// DAY 2 RECAP: a lookup table. Each name maps to the SVG shapes that draw it.
const shapes: Record<IconName, ReactNode> = {
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14c2.8 0 4.5 1.8 4.5 4.5" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 6h9M17 6h3" />
      <circle cx="15" cy="6" r="2" />
      <path d="M4 12h3M11 12h9" />
      <circle cx="9" cy="12" r="2" />
      <path d="M4 18h11M19 18h1" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  logout: (
    <>
      <path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4" />
      <path d="M16 8l4 4-4 4M20 12H9" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  arrowLeft: <path d="M19 12H5M12 5l-7 7 7 7" />,
};

interface IconProps {
  name: IconName; // which icon to draw
  className?: string; // OPTIONAL: size and color classes
}

function Icon({ name, className = "size-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24" // the drawing area is 24 by 24 units
      fill="none" // shapes are outlines, not filled
      stroke="currentColor" // the line color follows the text color
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true" // decorative: screen readers skip it
    >
      {shapes[name]}
    </svg>
  );
}

export default Icon;