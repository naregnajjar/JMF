import Container from 'react-bootstrap/Container';

import SitePageLayout from '@/components/SitePageLayout/SitePageLayout';

import type { FC } from 'react';

import styles from './page.module.css';

const OurPeoplePage: FC = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/our-people-bg.webp' title='Our People'>
      <main className={styles.peopleMain}>
        <Container className={styles.peopleText}>
          <section aria-labelledby='ra-advisory-title' className={styles.peopleSection}>
            <h2 className='fw-bold mb-3' id='ra-advisory-title'>
              RA Advisory Committee
            </h2>
            <p className='mb-3'>
              The Republic of Armenia Advisory Committee (RAAC) gives local advice to JMF. Its
              members come from the Armenian Apostolic Orthodox, Armenian Catholic, and Armenian
              Evangelical churches.
            </p>
            <p className='fw-bold'>Current members:</p>
            <ul className={styles.peopleList}>
              <li>Rev. Father Barouyr Avetisyan 1</li>
              <li>Rev. Albert Paytyan</li>
              <li>Sister Arousiag Sajonyan</li>
              <li>Karine Ghukasyan</li>
            </ul>
          </section>
          <section aria-labelledby='jinishian-people-title' className={styles.peopleSection}>
            <h2 className='fw-bold mb-3' id='jinishian-people-title'>
              Who are we: the people of Jinishian
            </h2>
            <h3 className='fw-bold mb-3'>Staff (Team)</h3>
            <ul className={styles.peopleList}>
              <li>Armen Hakobyan, Executive Director</li>
              <li>Eliza Minasyan, JMP Director</li>
              <li>Liana Sargsyan, Economic Development Program Coordinator / Deputy Director</li>
              <li>Ruben Krikyan, Civil Society and Education Program Coordinator</li>
              <li>Zaruhi Janibekyan, Health Program Coordinator</li>
              <li>Gevorg Aboyan, Community Development Program Coordinator</li>
              <li>Hasmik Sevumyan, Economic Development Project Officer</li>
              <li>Anahit Nersisyan, Economic Development Project Officer</li>
              <li>Anjela Ambroyan, YEC Project Officer</li>
              <li>Artur Galstyan, Financial Manager</li>
              <li>Ani Sargsyan, Accountant</li>
              <li>Shushan Aleksanyan, Executive Assistant</li>
              <li>Ashot Aslikyan, Office Manager</li>
              <li>Gurgen Petrosyan, Driver</li>
            </ul>
            <h3 className='fw-bold'>Board of Trustees</h3>
            <ul className={styles.peopleList}>
              <li>Eliza Minasyan</li>
              <li>Philip James Woods</li>
              <li>Sara Luanne Pottschmidt</li>
              <li>Luciano Kovacs</li>
            </ul>
          </section>
        </Container>
      </main>
    </SitePageLayout>
  );
};

export default OurPeoplePage;
