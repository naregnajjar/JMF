'use client';

import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import Button from '@/ui/Button/Button';

import type { FC } from 'react';

import styles from './MainMenu.module.css';

const ABOUT_LINKS = [
  { href: '/our-history', label: 'Our History' },
  { href: '/about-us', label: 'Mission, Vision & Strategies Core Values' },
  { href: '/our-people', label: 'RA Advisory Committee' },
  { href: '/our-people', label: 'Who are we (the people of Jinishian)' },
  { href: '/reports', label: 'Reports' },
];

const PROGRAM_LINKS = [
  { href: '/services', label: 'Community Development' },
  { href: '/services', label: 'Education' },
  { href: '/services', label: 'Economic Development' },
  { href: '/services', label: 'Civil Society' },
  { href: '/services', label: 'Health' },
  { href: '/services', label: 'Relief and Spiritual Uplift' },
  { href: '/services', label: 'View All Projects' },
];

const MEDIA_LINKS = [
  { href: '/blogs', label: 'Announcements' },
  { href: '/testimonial', label: "Success Stories's" },
  { href: '/reports', label: 'Publications' },
];

const MainMenu: FC = () => {
  const [isFixed, setIsFixed] = useState(false);
  const pathname = usePathname();
  const isAboutActive = ['/about-us', '/our-history', '/our-people'].includes(pathname);
  const isProgramsActive = pathname.startsWith('/services');
  const isMediaActive = ['/media-center', '/blogs', '/testimonial', '/reports'].includes(pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Navbar
      className={clsx(styles.mainMenu, isFixed && styles.menuFixed)}
      collapseOnSelect
      expand='lg'
      variant='dark'
    >
      <Container>
        <Navbar.Brand
          aria-label='Jinishian Memorial Foundation home'
          as={Link}
          className={styles.brand}
          href='/'
        >
          <Image
            alt='Jinishian Memorial Foundation'
            height={60}
            priority
            src='/images/brand/jmf-logo-white.png'
            width={165}
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='jmf-main-navigation' aria-label='Toggle navigation'>
          <svg aria-hidden='true' className={styles.toggleIcon} fill='none' viewBox='0 0 24 24'>
            <path
              d='M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
            />
          </svg>
        </Navbar.Toggle>
        <Navbar.Collapse id='jmf-main-navigation'>
          <Nav className={styles.navLinks}>
            <Nav.Link active={pathname === '/'} as={Link} href='/'>
              Home
            </Nav.Link>
            <NavDropdown
              active={isAboutActive}
              id='jmf-about-dropdown'
              renderMenuOnMount
              title={
                <>
                  About Us
                  <span aria-hidden='true' className={styles.dropdownChevron} />
                </>
              }
            >
              {ABOUT_LINKS.map(({ href, label }) => (
                <NavDropdown.Item as={Link} href={href} key={label}>
                  {label}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <NavDropdown
              active={isProgramsActive}
              id='jmf-programs-dropdown'
              renderMenuOnMount
              title={
                <>
                  Programs &amp; Projects,
                  <span aria-hidden='true' className={styles.dropdownChevron} />
                </>
              }
            >
              {PROGRAM_LINKS.map(({ href, label }) => (
                <NavDropdown.Item as={Link} href={href} key={label}>
                  {label}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <NavDropdown
              active={isMediaActive}
              id='jmf-media-dropdown'
              renderMenuOnMount
              title={
                <>
                  Media Center
                  <span aria-hidden='true' className={styles.dropdownChevron} />
                </>
              }
            >
              {MEDIA_LINKS.map(({ href, label }) => (
                <NavDropdown.Item as={Link} href={href} key={label}>
                  {label}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <Nav.Link as={Link} href='/blogs'>
              Study Tour
            </Nav.Link>
            <Nav.Link as={Link} href='/contact'>
              Contact
            </Nav.Link>
          </Nav>
          <div className={styles.menuRight}>
            <Button
              isDisabled
              as='button'
              href='/donors-list'
              className={styles.donationLink}
              icon={
                <FontAwesomeIcon
                  aria-hidden='true'
                  className={styles.donationIcon}
                  icon={faArrowUp}
                />
              }
              iconPosition='right'
            >
              Donation
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MainMenu;
