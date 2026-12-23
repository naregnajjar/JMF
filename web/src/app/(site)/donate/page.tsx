import { SitePageLayout } from '@/components/SitePageLayout/SitePageLayout';

import { Button } from '@/ui/Button/Button';

import styles from './page.module.css';

const DONATION_URL = 'https://pma.pcusa.org/donate/make-a-gift/gift-info/E051792/';

const DonatePage = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/donate-bg.webp' title='Donate'>
      <main className={styles.main}>
        <div className={styles.content}>
          <div className='rich-text mb-4'>
            <h2>Thank you for your interest in contributing to our work in the region.</h2>
            <p>
              <strong>
                Your donation will directly support vulnerable populations in Armenia.
              </strong>
              With your help, we are implementing <strong>27 active programs</strong> that reach
              more than 45,000 people.
            </p>
            <p>
              These initiatives provide
              <strong>
                essential assistance, foster economic resilience, and invest in the leadership of
                young people
              </strong>
              striving to create a better future. Your generosity strengthens communities facing the
              lasting effects of conflict and economic instability.
            </p>
            <p>
              Thank you once again for your incredible generosity and for being a shining light in
              the lives of those who need it most.
            </p>
          </div>
          <section aria-labelledby='donation-options'>
            <p id='donation-options' className='mb-3'>
              Please see the options to contribute below:
            </p>
            <div className={styles.options}>
              <div>
                <h2>Give online</h2>
                <Button as='a' href={DONATION_URL} isFullWidth>
                  Donate through PC(USA)
                </Button>
              </div>
              <div>
                <h2>Give by check</h2>
                <div>
                  <p>Mail a check to:</p>
                  <address>PC(USA) P.O. Box 643700 Pittsburgh, PA 15264</address>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </SitePageLayout>
  );
};

export default DonatePage;
