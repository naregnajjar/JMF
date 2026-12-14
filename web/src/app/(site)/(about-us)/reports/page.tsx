import Container from 'react-bootstrap/Container';

import SitePageLayout from '@/components/SitePageLayout/SitePageLayout';

import type { FC } from 'react';

import styles from './page.module.css';

const REPORTS = [
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%202024%20AR_pages_%20PDF%20for%20digital%20use.pdf',
    label: 'Jinishian Annual Report 2024',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202023.pdf',
    label: 'Jinishian Annual Report 2023',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202022.pdf',
    label: 'Jinishian Annual Report 2022',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%20for%202021_2.pdf',
    label: 'Jinishian Annual Report 2021',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202020.pdf',
    label: 'Jinishian Annual Report 2020',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202019.pdf',
    label: 'Jinishian Annual Report 2019',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202018.pdf',
    label: 'Jinishian Annual Report 2018',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202017.pdf',
    label: 'Jinishian Annual Report 2017',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JIN_Annual%20Report_2016_web.pdf',
    label: 'Jinishian Annual Report 2016',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202015_1.pdf',
    label: 'Jinishian Annual Report 2015',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202014_0.pdf',
    label: 'Jinishian Annual Report 2014',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202013_0.pdf',
    label: 'Jinishian Annual Report 2013',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202012_0.pdf',
    label: 'Jinishian Annual Report 2012',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202011-opt.pdf',
    label: 'Jinishian Annual Report 2011',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202010.pdf',
    label: 'Jinishian Annual Report 2010',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Jinishian%20Annual%20Report%202009.pdf',
    label: 'Jinishian Annual Report 2009',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/Annual%20Report%202008.pdf',
    label: 'Jinishian Annual Report 2008',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20%20Annual%20Report%202007.pdf',
    label: 'Jinishian Annual Report 2007',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202006.pdf',
    label: 'Jinishian Annual Report 2006',
  },
  {
    href: 'https://www.jinishian.org/sites/default/files/JMF%20Annual%20Report%202005.pdf',
    label: 'Jinishian Annual Report 2005',
  },
];

const ReportsPage: FC = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/reports-bg.webp' title='Our Reports'>
      <main className={styles.reportsMain}>
        <Container className={styles.reportsText}>
          <p>Read our latest reports here:</p>
          <ul className={styles.reportsList}>
            {REPORTS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} rel='noopener noreferrer' target='_blank'>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </main>
    </SitePageLayout>
  );
};

export default ReportsPage;
