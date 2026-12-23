import type { ReactElement } from 'react';

export interface CardCarouselProps {
  /** Accessible name for the carousel. */
  label: string;
  /** Ordered cards with stable keys. */
  children: ReactElement[];
}
