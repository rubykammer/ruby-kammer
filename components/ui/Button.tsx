type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-bold transition-colors duration-200 whitespace-nowrap";

const variants = {
  // White text on the violet primary: 5.7:1 contrast.
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover shadow-soft",
  secondary:
    "border border-ink/35 text-ink hover:border-primary hover:text-primary",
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
