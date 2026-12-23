import Image from 'next/image';
import Link from 'next/link';

import type { CategoryItemProps } from './CategoryItem.props';

import styles from './CategoryItem.module.css';

export const CategoryItem = ({ title, href, image }: CategoryItemProps) => {
  return (
    <Link href={href} className={styles.item}>
      <div className={styles.photo}>
        <Image src={image} alt='' fill sizes='(min-width: 992px) 170px, 140px' />
      </div>
      <h3 className={styles.title}>{title}</h3>
    </Link>
  );
};
