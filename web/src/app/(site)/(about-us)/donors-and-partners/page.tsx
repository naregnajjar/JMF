import { DonorList } from '@/components/DonorList/DonorList';
import { SitePageLayout } from '@/components/SitePageLayout/SitePageLayout';

import { Slider } from '@/ui/Slider/Slider';

import donors from './donors.json';
import logos from './logos.json';

import type { FC } from 'react';

import styles from './page.module.css';

const DonorsAndPartnersPage: FC = () => {
  return (
    <SitePageLayout
      backgroundImage='/images/backgrounds/our-donors-and-partners-bg.webp'
      title='Our Donors and Partners'
    >
      <main className={styles.main}>
        <h2 className='h1 mb-4'>Our Donors and Partners</h2>
        <p className='mb-4'>
          We are deeply grateful to our donors and partners, whose generosity and trust make our
          work in Armenia possible. Together, we are helping build stronger communities, brighter
          futures and lasting change.
        </p>
        <div className='my-5'>
          <Slider items={logos} label='Our donors and partners' />
        </div>
        <div>
          <h3 className='mb-2'>Private Donors names:</h3>
          <DonorList names={donors} />
        </div>
      </main>
    </SitePageLayout>
  );
};

export default DonorsAndPartnersPage;
