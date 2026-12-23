import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Link from 'next/link';

import type { PaginationProps } from './Pagination.props';
import type { ReactNode } from 'react';

import styles from './Pagination.module.css';

const getDefaultHref = (page: number) => `?page=${page}`;

const getPages = (current: number, total: number) => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, 'end', total];
  }

  if (current >= total - 3) {
    return [1, 'start', total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, 'start', current - 1, current, current + 1, 'end', total];
};

export const Pagination = (props: PaginationProps) => {
  const {
    currentPage,
    totalPages,
    getPageHref = getDefaultHref,
    className,
    ariaLabel = 'Page navigation',
  } = props;

  if (!Number.isSafeInteger(totalPages) || totalPages <= 1) {
    return null;
  }

  const current = Number.isSafeInteger(currentPage)
    ? Math.min(Math.max(currentPage, 1), totalPages)
    : 1;

  const renderItem = (page: number, content: ReactNode, label?: string) => {
    const isDisabled = page < 1 || page > totalPages;
    const isCurrent = page === current;
    const classes = clsx('page-link', styles.link, {
      active: isCurrent,
      disabled: isDisabled,
    });

    return (
      <li className='page-item' key={label ?? page}>
        {isDisabled || isCurrent ? (
          <span
            aria-current={isCurrent ? 'page' : undefined}
            aria-disabled={isDisabled || undefined}
            aria-label={label}
            className={classes}
          >
            {content}
          </span>
        ) : (
          <Link aria-label={label} className={classes} href={getPageHref(page)}>
            {content}
          </Link>
        )}
      </li>
    );
  };

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className={clsx('pagination justify-content-center', styles.list)}>
        {renderItem(
          current - 1,
          <FontAwesomeIcon aria-hidden='true' icon={faArrowLeft} />,
          'Previous',
        )}
        {getPages(current, totalPages).map((page) => {
          if (typeof page === 'string') {
            return (
              <li aria-hidden='true' className={styles.gap} key={page}>
                …
              </li>
            );
          }

          return renderItem(page, String(page).padStart(2, '0'));
        })}
        {renderItem(
          current + 1,
          <FontAwesomeIcon aria-hidden='true' icon={faArrowRight} />,
          'Next',
        )}
      </ul>
    </nav>
  );
};
