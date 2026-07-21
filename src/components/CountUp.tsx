"use client";

import { useEffect, useRef } from "react";

interface Props {
  target: number;
  duration?: number;
}

export default function CountUp({ target, duration = 2000 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startTime: number | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startTime) {
          startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - (startTime || 0);
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toString();
            if (progress < 1) requestAnimationFrame(animate);
            else el.textContent = target.toString();
          };
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>0</span>;
}
