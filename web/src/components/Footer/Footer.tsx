import { faFacebookF, faLinkedinIn, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Link from 'next/link';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import type { FC } from 'react';

import styles from './Footer.module.css';

const companyLinks = [
  { href: '/about-us', label: 'About Us' },
  { label: 'Our News' },
  { label: 'Our Campaign' },
  { href: 'mailto:jmf@jinishian.am', label: 'Contact Us' },
  {
    href: 'mailto:jmf@jinishian.am?subject=Become%20a%20volunteer',
    label: 'Become volunteer',
  },
];

const serviceLinks = [
  'education',
  'Medical Help',
  'Healthy Foods',
  'envirinment',
  'financial support',
];

const socialLinks = [
  { icon: faFacebookF, label: 'Facebook' },
  { icon: faLinkedinIn, label: 'LinkedIn' },
  { icon: faYoutube, label: 'YouTube' },
];

const Footer: FC = () => (
  <footer className={styles.footer}>
    <Container>
      <Row>
        <Col xs={12}>
          <div className={styles.topSection}>
            <Link aria-label='Jinishian Memorial Foundation home' href='/'>
              <Image
                alt='Jinishian Memorial Foundation'
                className={styles.logo}
                height={64}
                src='/images/brand/jmf-logo-white.png'
                width={165}
              />
            </Link>
            <ul className={styles.stats}>
              <li className={styles.statCard}>
                <span aria-hidden='true' className={styles.statIconContainer}>
                  <svg
                    className={styles.statIcon}
                    fill='none'
                    stroke='currentColor'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                    viewBox='0 0 24 24'
                  >
                    <path d='M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z' />
                  </svg>
                </span>
                <h4 className={styles.statValue}>16</h4>
                <p className={styles.statLabel}>Number of Projects Running</p>
              </li>
              <li className={styles.statCard}>
                <span aria-hidden='true' className={styles.statIconContainer}>
                  <svg
                    className={styles.statIcon}
                    fill='none'
                    stroke='currentColor'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                    viewBox='0 0 24 24'
                  >
                    <path d='M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
                  </svg>
                </span>
                <h4 className={styles.statValue}>45000</h4>
                <p className={styles.statLabel}>Number of benificiaries</p>
              </li>
            </ul>
          </div>
        </Col>
      </Row>

      <Row className={`${styles.footerContent} justify-content-between`}>
        <Col xs={12} sm={6} lg={2}>
          <section aria-labelledby='footer-company'>
            <h2 className={styles.heading} id='footer-company'>
              company
            </h2>
            <ul className={styles.linkList}>
              {companyLinks.map(({ href, label }) => (
                <li key={label}>
                  {href ? (
                    href.startsWith('mailto:') ? (
                      <a href={href}>{label}</a>
                    ) : (
                      <Link href={href}>{label}</Link>
                    )
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </Col>
        <Col xs={12} sm={6} lg={2}>
          <section aria-labelledby='footer-services'>
            <h2 className={styles.heading} id='footer-services'>
              Service
            </h2>
            <ul className={styles.linkList}>
              {serviceLinks.map((label) => (
                <li key={label}>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <section aria-labelledby='footer-contact'>
            <h2 className={styles.heading} id='footer-contact'>
              contact us
            </h2>
            <ul className={styles.contactList}>
              <li>
                <span aria-hidden='true' className={styles.contactIcon}>
                  <svg
                    fill='none'
                    stroke='currentColor'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                    viewBox='0 0 24 24'
                  >
                    <path d='M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75' />
                  </svg>
                </span>
                <a href='mailto:jmf@jinishian.am'>jmf@jinishian.am</a>
              </li>
              <li>
                <span aria-hidden='true' className={styles.contactIcon}>
                  <svg
                    fill='none'
                    stroke='currentColor'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                    viewBox='0 0 24 24'
                  >
                    <path d='M15.75 3.75 18 6m0 0 2.25 2.25M18 6l2.25-2.25M18 6l-2.25 2.25m1.5 13.5c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 0 1 4.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 0 0-.38 1.21 12.035 12.035 0 0 0 7.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 0 1 1.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 0 1-2.25 2.25h-2.25Z' />
                  </svg>
                </span>
                <a href='tel:+37410544417'>+374 (10) 54 44 17 | 54 44 18</a>
              </li>
              <li>
                <span aria-hidden='true' className={styles.contactIcon}>
                  <svg
                    fill='none'
                    stroke='currentColor'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                    viewBox='0 0 24 24'
                  >
                    <path d='M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z' />
                    <path d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z' />
                  </svg>
                </span>
                {/* TODO: Replace with the correct address. */}
                <span>Sleepy Hollow Street 68/210. New York 1423</span>
              </li>
            </ul>
          </section>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <section aria-labelledby='footer-newsletter'>
            <h2 className={styles.heading} id='footer-newsletter'>
              newsletter
            </h2>
            <form
              action='mailto:jmf@jinishian.am'
              className={styles.newsletterForm}
              encType='text/plain'
              method='post'
            >
              <input
                aria-label='Email address'
                className={styles.newsletterInput}
                name='email'
                placeholder='Subscribe'
                required
                type='email'
              />
              <button
                aria-label='Subscribe by email'
                className={styles.newsletterButton}
                type='submit'
              >
                <FontAwesomeIcon aria-hidden='true' icon={faPaperPlane} />
              </button>
            </form>
            <ul aria-label='Social media' className={styles.socialList}>
              {socialLinks.map(({ icon, label }) => (
                <li key={label}>
                  <a aria-label={label} href='#'>
                    <FontAwesomeIcon aria-hidden='true' icon={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Col>
      </Row>

      <Row>
        <Col xs={12}>
          <div className={styles.bottomSection}>
            <p>Copyright © 2027 All Rights Reserved</p>
            <ul className={styles.legalLinks}>
              <li>
                <span>Privacy Policy</span>
              </li>
              <li>
                <span>Terms &amp; Conditions</span>
              </li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;
