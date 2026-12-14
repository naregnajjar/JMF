import Container from 'react-bootstrap/Container';

import SitePageLayout from '@/components/SitePageLayout/SitePageLayout';

import type { FC } from 'react';

import styles from './page.module.css';

const OurHistory: FC = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/our-history-bg.webp' title='Our History'>
      <main className={styles.historyMain}>
        <Container className={styles.historyText}>
          <section aria-labelledby='jmf-history-title' className={styles.historyIntro}>
            <h2 className='fw-bold' id='jmf-history-title'>
              Jinishian Memorial Foundation (JMF)
            </h2>
            <p>
              JMF began work in Armenia in 1993 and became legally registered in Armenia as a local
              foundation in 1999. JMF is primarily sponsored by the Jinishian Memorial Program (JMP)
              of the Presbyterian Church USA. The Jinishian Memorial Program (JMP) is a charitable
              trust that was established on May 17, 1966 by the bequest of Vartan H. Jinishian in
              memory of his parents. Since 1966 JMP has provided basic services and direct relief to
              millions of poor Armenians in Lebanon, Syria, Turkey, Iran, Iraq, South America,
              Jordan and Armenia, who have lived in the midst of conflict and instability. After
              independence came in 1991, JMP began to explore extending its relief and development
              activities to Armenia. Since then it has provided economic, social and spiritual
              assistance to millions of needy Armenians, and supported more than 200 grassroots and
              local NGOs through partnering and collaboration.
            </p>
            <p>
              Today, JMF supports durable solutions to Armenia&apos;s social and economic problems.
            </p>
            <p>
              <strong>Mission</strong> JMF enables Armenians in need to move from poverty and
              despair to self-sufficiency and hope, through relief, development and spiritual
              uplift.
            </p>
            <p>
              <strong>Vision</strong> JMF contributes to economic and social development of Armenia
              via educating and empowering of children, youth and entrepreneurs through long term
              intervention and institutionalization of innovative development models
            </p>
            <p>
              <strong>Strategies</strong> JMF aims to adapt to meet current needs of Armenian
              communities by providing relief and development through these goals:
            </p>
            <ul className={styles.historyList}>
              <li>
                Ensure quality education and participatory management at schools throughout Armenia
              </li>
              <li>
                Create employment for young people and farmers primarily in the regions, also in
                Yerevan
              </li>
              <li>
                Develop and institutionalize mechanisms for protection of the rights of doctors and
                patients, to enhance health service providers&apos; ethics and build mutual trust
                and respect between health service providers and patients in Armenia
              </li>
              <li>Reinstate public solidarity among young people from Armenia and Diaspora</li>
            </ul>
          </section>
          <section aria-labelledby='core-values-title'>
            <h3 className='fw-bold' id='core-values-title'>
              Core Values
            </h3>
            <ul className={styles.historyList}>
              <li>
                Stewardship of the will and funds: JMP takes good care of the Jinishian will and
                program funds, to carry out the wishes of its donors in the best way.
              </li>
              <li>
                Accountability: JMP is honest and clear when reporting its results and failures, its
                goals, its budgets and its finances.
              </li>
              <li>
                Inclusiveness: JMP works as one team, and respects the different views of the people
                it serves and works with.
              </li>
              <li>
                Compassion: JMP treats its beneficiaries, staff and volunteers with compassion,
                fairness and respect.
              </li>
              <li>
                Transparency: JMP talks openly with the people it works with, while still keeping
                private information private when needed.
              </li>
              <li>
                Competency: JMP invests in training its staff, and looks for better ways to run its
                programs.
              </li>
            </ul>
          </section>
        </Container>
      </main>
    </SitePageLayout>
  );
};

export default OurHistory;
