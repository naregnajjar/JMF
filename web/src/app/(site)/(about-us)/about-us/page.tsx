import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import SitePageLayout from '@/components/SitePageLayout/SitePageLayout';

import type { FC } from 'react';

const Page: FC = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/breadcrumb-bg.webp' title='About Us'>
      <main className='mt-5'>
        <section>
          <Container>
            <Row>
              {/* About us content */}
              {/* video component */}
            </Row>
          </Container>
        </section>
        <section>{/* Services */}</section>
        <section>{/* Counter Section */}</section>
        <section>{/* Slider */}</section>
        <section>{/* Become volunteer */}</section>
        <section>{/* Our Volunteers */}</section>
        <section>{/* Our Partners slider */}</section>
        <section>{/* Video and Donate */}</section>
        <section>{/* FAQ */}</section>
      </main>
    </SitePageLayout>
  );
};

export default Page;
