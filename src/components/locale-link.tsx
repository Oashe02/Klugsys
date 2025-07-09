// components/locale-link.jsx
"use client";

import NextLink, { LinkProps } from "next/link";
import { useParams } from "next/navigation";
import { forwardRef } from "react";

interface LocaleLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    LinkProps {
  children: React.ReactNode;
}

const Link = forwardRef<HTMLAnchorElement, LocaleLinkProps>(
  ({ href, children, ...props }, ref) => {
    const { locale } = useParams();
    const formattedHref = String(href).startsWith("/") ? href : `/${href}`;

    if (props.target === "_blank") {
      return (
        <NextLink href={href} {...props} ref={ref}>
          {children}
        </NextLink>
      );
    }

    return (
      <NextLink href={`/${locale}${formattedHref}`} {...props} ref={ref}>
        {children}
      </NextLink>
    );
  },
);

Link.displayName = "LocaleLink";

export default Link;
