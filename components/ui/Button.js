import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm border transition-[color,background-color,border-color,transform] duration-300 ease-luxe active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "border-ink bg-ink text-cream hover:border-gold hover:bg-gold hover:text-ink",
  outline: "border-ink bg-transparent text-ink hover:bg-ink hover:text-cream",
  light: "border-cream bg-cream text-ink hover:border-gold hover:bg-gold",
  danger: "border-danger bg-danger text-cream hover:bg-ink hover:border-ink",
  "outline-danger": "border-danger bg-transparent text-danger hover:bg-danger hover:text-cream",
  "outline-light": "border-cream bg-transparent text-cream hover:bg-cream hover:text-ink",
};

const sizes = {
  md: "button-md px-6 py-2",
  sm: "button-sm px-2 py-1",
};

/**
 * Renders a Next <Link> when `href` is given, otherwise a <button>.
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  full = false,
  className = "",
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${full ? "w-full" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={`cursor-pointer ${classes}`} {...props}>
      {children}
    </button>
  );
}
