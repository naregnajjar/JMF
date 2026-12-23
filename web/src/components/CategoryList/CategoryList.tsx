import { CardCarousel } from '@/ui/CardCarousel/CardCarousel';

import { CategoryItem } from '../CategoryItem/CategoryItem';

import type { CategoryListProps } from './CategoryList.props';

import styles from './CategoryList.module.css';

export const CategoryList = ({ title = 'Browse by Category', items }: CategoryListProps) => {
  if (!items.length) {
    return null;
  }

  return (
    <section className={`container ${styles.section}`}>
      <h2 className={styles.heading}>{title}</h2>
      <CardCarousel label={title}>
        {items.map((item) => {
          return <CategoryItem key={`${item.href}-${item.title}`} {...item} />;
        })}
      </CardCarousel>
    </section>
  );
};
