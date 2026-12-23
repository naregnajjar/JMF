'use client';

import { useEffect, useRef, useState } from 'react';

import type { CardCarouselProps } from './CardCarousel.props';
import type { PointerEvent } from 'react';

import styles from './CardCarousel.module.css';

const AUTOPLAY_INTERVAL = 4000;
const DRAG_THRESHOLD = 6;

export const CardCarousel = ({ label, children }: CardCarouselProps) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ startX: 0, startLeft: 0, isDragging: false });
  const [pageCount, setPageCount] = useState(1);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const handleScroll = () => {
      const { clientWidth, scrollLeft, scrollWidth } = track;

      if (!clientWidth) {
        return;
      }

      const count = Math.ceil(scrollWidth / clientWidth);
      const isLast = scrollLeft + clientWidth >= scrollWidth - 1;

      setPageCount(count);
      setPage(isLast ? count - 1 : Math.min(count - 2, Math.round(scrollLeft / clientWidth)));
    };

    const observer = new ResizeObserver(handleScroll);
    observer.observe(track);
    track.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', handleScroll);
    };
  }, [children.length]);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || pageCount < 2) {
      return;
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (
        document.hidden ||
        track.hasAttribute('data-dragging') ||
        motion.matches ||
        track.parentElement?.matches(':hover, :focus-within')
      ) {
        return;
      }

      const next = (page + 1) % pageCount;
      track.scrollTo({ left: next * track.clientWidth });
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timer);
  }, [page, pageCount]);

  if (!children.length) {
    return null;
  }

  const handlePageClick = (index: number) => {
    const track = trackRef.current;
    if (track) {
      track.scrollTo({ left: index * track.clientWidth });
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLUListElement>) => {
    drag.current.isDragging = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || pageCount < 2) {
      return;
    }

    const track = event.currentTarget;
    const link = (event.target as Element).closest('a');
    (link ?? track).setPointerCapture(event.pointerId);
    drag.current.startX = event.clientX;
    drag.current.startLeft = track.scrollLeft;
  };

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const track = event.currentTarget;
    const target = event.target as Element;
    if (event.pointerType !== 'mouse' || !target.hasPointerCapture(event.pointerId)) {
      return;
    }

    const distance = drag.current.startX - event.clientX;
    if (!drag.current.isDragging && Math.abs(distance) < DRAG_THRESHOLD) {
      return;
    }

    drag.current.isDragging = true;
    track.dataset.dragging = 'true';
    track.scrollLeft = drag.current.startLeft + distance;
  };

  const handleDragEnd = (event: PointerEvent<HTMLUListElement>) => {
    const track = event.currentTarget;
    if (!track.hasAttribute('data-dragging')) {
      return;
    }

    const step = track.firstElementChild!.getBoundingClientRect().width;
    const distance = track.scrollLeft - drag.current.startLeft;
    const steps = Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / step));
    delete track.dataset.dragging;
    track.scrollTo({ left: drag.current.startLeft + steps * step });
  };

  return (
    <div role='region' aria-label={label} aria-roledescription='carousel'>
      <ul
        className={styles.track}
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onLostPointerCapture={handleDragEnd}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (drag.current.isDragging && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {children.map((child) => {
          return <li key={child.key}>{child}</li>;
        })}
      </ul>
      {pageCount > 1 && (
        <div className={styles.dots}>
          {Array.from({ length: pageCount }, (_, index) => {
            return (
              <button
                key={index}
                type='button'
                aria-label={`Page ${index + 1} of ${pageCount}`}
                aria-current={index === page ? 'page' : undefined}
                onClick={() => handlePageClick(index)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
