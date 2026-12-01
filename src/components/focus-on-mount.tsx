"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Renders a heading that receives focus when it mounts, so keyboard and
 * screen-reader users are moved to new results or errors after submitting.
 */
export function FocusHeading({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <h2 id={id} ref={ref} tabIndex={-1} className={className}>
      {children}
    </h2>
  );
}
