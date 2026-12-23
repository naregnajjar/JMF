'use client';

import { faArrowLeft, faArrowRight, faPause, faPlay } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import type { SliderProps } from './Slider.props';
import type { FC } from 'react';

import styles from './Slider.module.css';

const AUTOPLAY_INTERVAL = 4000;

const movePage = (track: HTMLElement, direction: 1 | -1) => {
  const { scrollWidth, clientWidth, scrollLeft } = track;
  const end = scrollWidth - clientWidth;
  let left = scrollLeft + direction * clientWidth;

  if (direction === 1 && scrollLeft >= end - 1) {
    left = 0;
  } else if (direction === -1 && scrollLeft <= 1) {
    left = end;
  }

  track.scrollTo({ left });
};

export const Slider: FC<SliderProps> = ({ items, label }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isPaused, setIsPaused] = useState(() => {
    return (
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const observer = new ResizeObserver(() => {
      setIsScrollable(track.scrollWidth > track.clientWidth);
    });
    observer.observe(track);

    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || !isScrollable || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden && !track.parentElement?.matches(':hover')) {
        movePage(track, 1);
      }
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isPaused, isScrollable]);

  const handleMove = (direction: 1 | -1) => {
    if (trackRef.current) {
      setIsPaused(true);
      movePage(trackRef.current, direction);
    }
  };

  if (!items.length) {
    return null;
  }

  return (
    <section className={styles.slider} aria-label={label} aria-roledescription='carousel'>
      <div
        ref={trackRef}
        className={styles.track}
        onTouchStart={() => setIsPaused(true)}
        onFocus={() => setIsPaused(true)}
      >
        {items.map(({ src, alt }) => {
          return (
            <div key={src} className={styles.slide}>
              <div className={styles.card}>
                <Image src={src} alt={alt} fill unoptimized />
              </div>
            </div>
          );
        })}
      </div>
      {isScrollable && (
        <>
          <button
            className={styles.previous}
            type='button'
            aria-label='Previous slides'
            onClick={() => handleMove(-1)}
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>
          <button
            className={styles.pause}
            type='button'
            aria-label={isPaused ? 'Start autoplay' : 'Pause autoplay'}
            onClick={() => setIsPaused(!isPaused)}
          >
            <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
          </button>
          <button
            className={styles.next}
            type='button'
            aria-label='Next slides'
            onClick={() => handleMove(1)}
          >
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </>
      )}
    </section>
  );
};
