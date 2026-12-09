type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 whitespace-nowrap";

const variants = {
  // Dark text on primary: 6:1 contrast (white would only be 3:1).
  primary:
    "bg-primary text-bg hover:bg-primary-hover shadow-soft",
  secondary:
    "border border-white/15 text-ink hover:border-primary hover:text-primary",
};

const sizes = {
  md: "px-6 py-3 text-base",
  sm: "px-4 py-2 text-sm",
};

/** Link styled as a button: every button on this site navigates somewhere. */
export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </a>
  );
}
