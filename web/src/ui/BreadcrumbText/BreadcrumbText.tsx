'use client';

import { faHome as faHomeV5 } from '@fortawesome/free-solid-svg-icons-v5';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Link from 'next/link';
import Breadcrumb from 'react-bootstrap/Breadcrumb';

import type { BreadcrumbTextProps } from './BreadcrumbText.props';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import type { FC } from 'react';

import styles from './BreadcrumbText.module.css';

const faHome: IconDefinition = {
  ...faHomeV5,
  iconName: 'house',
};

const BreadcrumbText: FC<BreadcrumbTextProps> = ({ title, breadcrumbs, headingId, className }) => {
  return (
    <div className={clsx(styles.breadcrumbText, className)}>
      <h1 className={styles.title} id={headingId}>
        {title}
      </h1>
      <div className={styles.navigation}>
        <FontAwesomeIcon aria-hidden='true' className={styles.homeIcon} icon={faHome} />
        <Breadcrumb listProps={{ className: styles.trail }}>
          {breadcrumbs.map(({ label, href }, index) =>
            href ? (
              <Breadcrumb.Item href={href} key={`${label}-${index}`} linkAs={Link}>
                {label}
              </Breadcrumb.Item>
            ) : (
              <li className='breadcrumb-item' key={`${label}-${index}`}>
                {label}
              </li>
            ),
          )}
          <Breadcrumb.Item active>{title}</Breadcrumb.Item>
        </Breadcrumb>
      </div>
    </div>
  );
};

export default BreadcrumbText;
