'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';

import { Button } from '@/ui/Button/Button';

import type { BannerProps } from './Banner.props';

import styles from './Banner.module.css';

const AUTOPLAY_INTERVAL = 4000;

export const Banner = ({ slides, href }: BannerProps) => {
  const isExternal = href.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(href);
  const buttonAs = isExternal ? 'a' : 'link';
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const hasMultipleSlides = slides.length > 1;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => setIsReducedMotion(preference.matches);

    handleMotionChange();
    preference.addEventListener('change', handleMotionChange);

    return () => preference.removeEventListener('change', handleMotionChange);
  }, []);

  if (!slides.length) {
    return null;
  }

  return (
    <section className={styles.banner} aria-label='Featured programs'>
      <Carousel
        fade
        controls={false}
        indicators={hasMultipleSlides}
        interval={hasMultipleSlides && !isReducedMotion ? AUTOPLAY_INTERVAL : null}
      >
        {slides.map(({ image, title, description, buttonLabel }, index) => {
          return (
            <Carousel.Item key={image} className={styles.slide}>
              <Image src={image} alt='' fill sizes='100vw' preload={index === 0} />
              <div className={styles.overlay}>
                <div className='container'>
                  <div className='row'>
                    <div className='col-lg-10 col-xl-9 col-xxl-8'>
                      <div className={styles.text}>
                        <h1>{title}</h1>
                        <p>{description}</p>
                        <Button as={buttonAs} href={href}>
                          {buttonLabel}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Carousel.Item>
          );
        })}
      </Carousel>
    </section>
  );
};
