import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost"|"transparent";
  className?: string;
};

export default function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "border border-neutral-950 bg-neutral-950 text-white hover:bg-white hover:text-neutral-950"
      : variant === "secondary"
        ? "border border-neutral-950 bg-white text-black hover:bg-neutral-950 hover:text-white"
        : variant === "transparent"
          ? "border border-black bg-transparent text-neutral-950 underline-offset-8 hover:bg-white hover:text-white hover:underline"
          : "border border-black bg-transparent text-neutral-950 underline-offset-8 hover:bg-white hover:text-white hover:underline";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-14 items-center justify-center px-8 text-[15px] font-medium tracking-tight transition duration-300 ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
