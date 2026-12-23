import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/ui/Button/Button';

import type { BlogItemProps } from './BlogItem.props';

import styles from './BlogItem.module.css';

const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export const BlogItem = ({
  author,
  date,
  title,
  text,
  href,
  image,
  imageAlt = '',
}: BlogItemProps) => {
  const isExternal = href.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(href);
  const ArticleLink = isExternal ? 'a' : Link;
  const published = new Date(date);

  return (
    <div className='col-xl-4 col-md-6'>
      <article className={styles.card}>
        <ArticleLink href={href} className={styles.image} aria-label={title}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes='(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw'
          />
        </ArticleLink>
        <div className={styles.content}>
          <ul className={styles.meta}>
            <li>
              <svg aria-hidden='true' viewBox='0 0 24 24'>
                <path
                  d='M6.75 3 v2.25 M17.25 3 v2.25 M3 18.75 V7.5 a2.25 2.25
                  0 0 1 2.25-2.25 h13.5 A2.25 2.25 0 0 1 21 7.5 v11.25
                  m-18 0 A2.25 2.25 0 0 0 5.25 21 h13.5 A2.25 2.25 0 0 0
                  21 18.75 m-18 0 v-7.5 A2.25 2.25 0 0 1 5.25 9 h13.5
                  A2.25 2.25 0 0 1 21 11.25 v7.5'
                />
              </svg>
              {Number.isNaN(published.getTime()) ? (
                date
              ) : (
                <time dateTime={published.toISOString()}>{DATE_FORMAT.format(published)}</time>
              )}
            </li>
            <li>
              <svg aria-hidden='true' viewBox='0 0 24 24'>
                <path
                  d='M15.75 6 a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0
                  Z M4.501 20.118 a7.5 7.5 0 0 1 14.998 0 A17.933 17.933
                  0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632 Z'
                />
              </svg>
              By {author}
            </li>
          </ul>
          <h2 className={styles.title}>
            <ArticleLink href={href}>{title}</ArticleLink>
          </h2>
          <p>{text}</p>
          <Button
            as={isExternal ? 'a' : 'link'}
            href={href}
            aria-label={`Read More about ${title}`}
          >
            Read More
          </Button>
        </div>
      </article>
    </div>
  );
};
