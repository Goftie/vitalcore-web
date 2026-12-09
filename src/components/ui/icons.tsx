type IconProps = { className?: string; size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const SearchIcon = ({ className, size = 20 }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);
export const UserIcon = ({ className, size = 16 }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);
export const BagIcon = ({ className, size = 18 }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M5 8h14l-1.2 11H6.2L5 8z" />
    <path d="M9 8V6a3 3 0 016 0v2" />
  </svg>
);
export const MenuIcon = ({ className, size = 20 }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);
export const CloseIcon = ({ className, size = 20 }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const ArrowUpRight = ({ className, size = 18 }: IconProps) => (
  <svg {...base(size)} strokeWidth={2} className={className}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);
export const ArrowLeft = ({ className, size = 18 }: IconProps) => (
  <svg {...base(size)} strokeWidth={2} className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);
export const ArrowRight = ({ className, size = 18 }: IconProps) => (
  <svg {...base(size)} strokeWidth={2} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const Spark = ({ className, size = 22, color = "currentColor" }: IconProps & { color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path fill={color} d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);
export const Leaf = ({ className, size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="currentColor"
      d="M17 2c-6 1-11 5-11 12 0 3 1.5 6 4 8 0-6 3-11 7-14-3 4-5 8-5 13 5-1 8-6 8-12 0-3-1-5-3-7z"
    />
  </svg>
);

/* product tag icons */
export const tagIcons: Record<string, React.ReactNode> = {
  Energy: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  Restoration: (
    <>
      <path d="M20 12a8 8 0 11-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </>
  ),
  "0% Fat": (
    <>
      <path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z" />
      <path d="M5 5l14 14" />
    </>
  ),
  "0% Sugar": (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <path d="M5 5l14 14" />
    </>
  ),
};
