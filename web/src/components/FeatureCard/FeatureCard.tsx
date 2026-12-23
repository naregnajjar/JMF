import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/ui/Button/Button';

import type { FeatureCardProps } from './FeatureCard.props';

import styles from './FeatureCard.module.css';

export const FeatureCard = ({
  title,
  text,
  href,
  image,
  imageType = 'photo',
  buttonLabel = 'Read more',
}: FeatureCardProps) => {
  const isExternal = href.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(href);
  const TitleLink = isExternal ? 'a' : Link;

  return (
    <article className={styles.card}>
      <div className={styles[imageType]}>
        <Image
          src={image}
          alt=''
          fill
          sizes={imageType === 'icon' ? '50px' : '(max-width: 575px) 100vw, 320px'}
        />
      </div>
      <h3 className={styles.title}>
        <TitleLink href={href}>{title}</TitleLink>
      </h3>
      <p>{text}</p>
      <Button
        appearance='secondary'
        as={isExternal ? 'a' : 'link'}
        href={href}
        aria-label={`${buttonLabel} about ${title}`}
      >
        {buttonLabel}
      </Button>
    </article>
  );
};
