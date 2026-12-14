import { faFacebookF, faLinkedinIn, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import MainMenu from '@/components/MainMenu/MainMenu';

import LanguageDropdown from '../../ui/LanguageDropdown/LanguageDropdown';

import type { FC } from 'react';

import styles from './Header.module.css';

const Header: FC = () => (
  <header className={styles.header}>
    <Container className={styles.topBar}>
      <Row className='align-items-center'>
        <Col className='d-none d-lg-block' lg={6}>
          <ul className={styles.contactList}>
            <li>
              <a className={styles.contactLink} href='mailto:jmf@jinishian.am'>
                <Image alt='' height={17} src='/images/icons/mail-icon.svg' width={20} />
                <span>jmf@jinishian.am</span>
              </a>
            </li>
            <li>
              <a className={styles.contactLink} href='tel:+37410544417'>
                <Image alt='' height={17} src='/images/icons/call-icon.svg' width={17} />
                <span>+374 (10) 54 44 17 | 54 44 18</span>
              </a>
            </li>
          </ul>
        </Col>
        <Col lg={6}>
          <div className={styles.headerRight}>
            <ul className={`${styles.socialLinks} d-none d-sm-flex`}>
              <li>
                <a
                  aria-label='Facebook'
                  className={styles.socialLink}
                  href='https://www.facebook.com/jinishianfoundation'
                >
                  <FontAwesomeIcon aria-hidden='true' icon={faFacebookF} />
                </a>
              </li>
              <li>
                <a
                  aria-label='Twitter'
                  className={styles.socialLink}
                  href='https://twitter.com/share?url=https%3A%2F%2Fwww.jinishian.org%2Fcontact&text=Contact'
                >
                  <FontAwesomeIcon aria-hidden='true' icon={faTwitter} />
                </a>
              </li>
              <li>
                <a
                  aria-label='LinkedIn'
                  className={styles.socialLink}
                  href='https://www.linkedin.com/shareArticle?mini=true&url=https%3A%2F%2Fwww.jinishian.org%2Fcontact&title=Contact&summary=&source=Jinishian%20Memorial%20Foundation'
                >
                  <FontAwesomeIcon aria-hidden='true' icon={faLinkedinIn} />
                </a>
              </li>
            </ul>
            <LanguageDropdown />
          </div>
        </Col>
      </Row>
    </Container>
    <MainMenu />
  </header>
);

export default Header;
