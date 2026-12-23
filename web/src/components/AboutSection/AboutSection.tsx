'use client';

import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';

import { Button } from '@/ui/Button/Button';

import type { AboutSectionProps } from './AboutSection.props';

import styles from './AboutSection.module.css';

export const AboutSection = ({
  image,
  youtubeId,
  label,
  title,
  text,
  href,
  buttonLabel = 'Learn More',
}: AboutSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isExternal = href.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(href);
  const video = encodeURIComponent(youtubeId);

  return (
    <section className={`container ${styles.section}`}>
      <div className='row'>
        <div className='col-lg-5'>
          <div className={styles.cover}>
            <Image src={image} alt='' fill sizes='(min-width: 992px) 42vw, 100vw' />
            <button
              type='button'
              className={styles.play}
              aria-label={`Play video: ${title}`}
              aria-haspopup='dialog'
              onClick={() => setIsOpen(true)}
            >
              <FontAwesomeIcon icon={faPlay} aria-hidden='true' />
            </button>
          </div>
        </div>
        <div className='col-lg-7'>
          <div className={styles.content}>
            <div>
              <span className={styles.label}>{label}</span>
              <h2 className={styles.title}>{title}</h2>
            </div>
            <p>{text}</p>
            <Button as={isExternal ? 'a' : 'link'} href={href}>
              {buttonLabel}
            </Button>
          </div>
        </div>
      </div>
      <Modal show={isOpen} onHide={() => setIsOpen(false)} aria-label={title} size='lg' centered>
        {isOpen && (
          <div className='ratio ratio-16x9'>
            <iframe
              title={title}
              src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`}
              allow='autoplay; encrypted-media; picture-in-picture'
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </section>
  );
};
