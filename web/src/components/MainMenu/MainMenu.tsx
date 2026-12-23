'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { Button } from '@/ui/Button/Button';

import type { FC } from 'react';

import styles from './MainMenu.module.css';

const ABOUT_LINKS = [
  { href: '/our-history', label: 'Our History, Mission and Vision' },
  { href: '/our-people', label: 'Our People' },
  { href: '/reports', label: 'Our Reports' },
  { href: '/donors-and-partners', label: 'Donors and Partners' },
];

const PROGRAM_LINKS = [
  { href: '/all-projects-and-programs', label: 'All Projects and Programs' },
  { href: '/services', label: 'Community Development' },
  { href: '/education', label: 'Education' },
  { href: '/economic-development', label: 'Economic Development' },
  { href: '/civil-society', label: 'Civil Society' },
  { href: '/health', label: 'Health' },
];

const MEDIA_LINKS = [
  { href: '/news', label: 'News' },
  { href: '/testimonial', label: 'Success Stories' },
  { href: '/blogs', label: 'Announcements' },
  { href: '/reports', label: 'Publications' },
];

export const MainMenu: FC = () => {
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
                  Programs &amp; Projects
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
            <Nav.Link as={Link} href='/contact-us'>
              Contact
            </Nav.Link>
          </Nav>
          <div className={styles.menuRight}>
            <Button as='link' href='/donate'>
              Donation
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
