'use client';

import { useEffect, useRef, useState } from 'react';

import type { CounterItem, CounterSectionProps } from './CounterSection.props';

import styles from './CounterSection.module.css';

const ICONS: Record<CounterItem['icon'], string> = {
  projects: 'counter-icon-1.svg',
  team: 'counter-icon-2.svg',
  reviews: 'counter-icon-3.svg',
  awards: 'counter-icon-4.svg',
};

const DURATION_MS = 1200;

export const CounterSection = ({ items }: CounterSectionProps) => {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  const hasItems = items.length > 0;

  useEffect(() => {
    const element = section.current;

    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = Math.max(0, now - start);
        const fraction = Math.min(elapsed / DURATION_MS, 1);
        setProgress(1 - (1 - fraction) ** 3);

        if (fraction < 1) {
          frame = requestAnimationFrame(animate);
        }
      };

      frame = requestAnimationFrame(animate);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [hasItems]);

  if (!hasItems) {
    return null;
  }

  return (
    <section ref={section} className={styles.section}>
      <ul className={`container ${styles.list}`}>
        {items.map(({ id, icon, value, label }, index) => {
          const maskImage = `url(/images/icons/${ICONS[icon]})`;

          return (
            <li key={id ?? index} className={styles.item}>
              <div className={styles.icon} aria-hidden='true'>
                <div style={{ maskImage }} />
              </div>
              <div className={styles.value} aria-hidden='true'>
                {progress === 1 ? value : Math.floor(value * progress)}
              </div>
              <span className='visually-hidden'>{value}</span>
              <p className={styles.label}>{label}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
