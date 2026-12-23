import { CardCarousel } from '@/ui/CardCarousel/CardCarousel';

import { FeatureCard } from '../FeatureCard/FeatureCard';

import type { FeatureListProps } from './FeatureList.props';

import styles from './FeatureList.module.css';

export const FeatureList = ({ title, items, layout = 'carousel' }: FeatureListProps) => {
  if (!items.length) {
    return null;
  }

  const cards = items.map((item) => {
    return <FeatureCard key={`${item.href}-${item.title}`} {...item} />;
  });

  return (
    <section className={`container ${styles.section}`}>
      <h2 className={styles.heading}>{title}</h2>
      {layout === 'carousel' ? (
        <CardCarousel label={title}>{cards}</CardCarousel>
      ) : (
        <ul className={styles.grid}>
          {cards.map((card) => {
            return <li key={card.key}>{card}</li>;
          })}
        </ul>
      )}
    </section>
  );
};
