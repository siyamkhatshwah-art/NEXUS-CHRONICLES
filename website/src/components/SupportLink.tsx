import type { AnchorHTMLAttributes, ReactNode } from "react";
import { KOFI_URL } from "../lib/support";

type SupportLinkProps = {
  className?: string;
  children?: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel" | "children">;

export function SupportLink({ className, children = "Support", ...rest }: SupportLinkProps) {
  return (
    <a className={className} href={KOFI_URL} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
