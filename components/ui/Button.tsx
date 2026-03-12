import Link from "next/link";
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";

type BaseProps = {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseClasses =
  "inline-block rounded-[2px] font-heading font-extrabold uppercase tracking-wider text-sm transition-all focus:outline-2 focus:outline-offset-2 focus:outline-forest-light";

const variantClasses: Record<"primary" | "secondary", string> = {
  primary: "text-white py-3.5 px-8 hover:opacity-90",
  secondary:
    "bg-transparent border-2 border-forest-mid text-forest-mid py-3 px-8 hover:bg-forest-mid hover:text-white",
};

const primaryGradient = {
  backgroundImage: "linear-gradient(204.4deg, #527984, #1D9E75, #C4DAB5)",
};

export default function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    return (
      <Link
        href={href}
        className={classes}
        style={variant === "primary" ? primaryGradient : undefined}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, "href">;
  return (
    <button
      className={classes}
      style={variant === "primary" ? primaryGradient : undefined}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
