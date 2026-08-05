"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger within a group, in milliseconds. Keep it under ~200. */
  delay?: number;
  className?: string;
};

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. The actual transition lives in globals.css under [data-reveal] so the
 * timing stays consistent with the rest of the site.
 *
 * Reveals once and then disconnects — elements re-animating on every scroll
 * past is the kind of thing that feels clever for a day and cheap forever.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      // Fire a little before the element reaches the fold so the motion has
      // finished by the time it is properly in view.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      data-visible={visible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
