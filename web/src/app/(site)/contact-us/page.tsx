import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { ContactForm } from '@/components/ContactForm/ContactForm';
import { ContactInfoList } from '@/components/ContactInfoList/ContactInfoList';
import { GoogleMap } from '@/components/GoogleMap/GoogleMap';
import { SitePageLayout } from '@/components/SitePageLayout/SitePageLayout';

import type { ContactInfoListEntry } from '@/components/ContactInfoList/ContactInfoList.props';

const OFFICE_ADDRESS = '34 Abovian str, apt 5, Yerevan 0009, Armenia';

const CONTACTS: readonly ContactInfoListEntry[] = [
  {
    id: 'address',
    title: 'Office Address',
    icon: <FontAwesomeIcon icon={faLocationDot} />,
    children: <p>{OFFICE_ADDRESS}</p>,
  },
  {
    id: 'email',
    title: 'Email',
    icon: <FontAwesomeIcon icon={faEnvelope} />,
    children: <a href='mailto:jmf@jinishian.am'>jmf@jinishian.am</a>,
  },
  {
    id: 'telephone',
    title: 'Telephone',
    icon: <FontAwesomeIcon icon={faPhone} />,
    children: <a href='tel:+37410544417'>+374 (10) 54 44 17, 54 44 18</a>,
  },
];

const ContactUsPage = () => {
  return (
    <SitePageLayout backgroundImage='/images/backgrounds/contact-us-bg.webp' title='Contact Us'>
      <main className='py-5'>
        <section aria-label='Contact information'>
          <ContactInfoList items={CONTACTS} />
          <ContactForm />
          <GoogleMap />
        </section>
      </main>
    </SitePageLayout>
  );
};

export default ContactUsPage;
