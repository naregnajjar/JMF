import { AboutSection } from '@/components/AboutSection/AboutSection';
import { Banner } from '@/components/Banner/Banner';
import { CategoryList } from '@/components/CategoryList/CategoryList';
import { FeatureList } from '@/components/FeatureList/FeatureList';

const COMMON_CONTENT = {
  description:
    'Join our mission to provide food, shelter, education, and hope to ' +
    'communities in need. Every act of kindness brings us closer to a ' +
    'better world.',
  buttonLabel: 'Explore Our Programs',
};

const SLIDES = [
  {
    ...COMMON_CONTENT,
    image: '/images/projects-programs/rehab-cneter-for-children-2.jpg',
    title: 'Your Kindness Can Light Up Lives.',
  },
  {
    ...COMMON_CONTENT,
    image: '/images/projects-programs/rehab-cneter-for-children-3.jpg',
    title: 'Taking Care of the Elderly Makes Happy.',
  },
  {
    ...COMMON_CONTENT,
    image: '/images/projects-programs/rehab-cneter-for-children-4.jpg',
    title: 'Let’s give them a helping hand.',
  },
  {
    ...COMMON_CONTENT,
    image: '/images/projects-programs/rehab-cneter-for-children-5.jpg',
    title: 'Give Some Hand The people poor.',
  },
];

const PROGRAMS_URL = '/all-projects-and-programs';

const CATEGORIES = [
  {
    title: 'All Projects and Programs',
    image: '/images/projects-programs/rehab-cneter-for-children-1.jpg',
    href: PROGRAMS_URL,
  },
  {
    title: 'Community Development',
    image: '/images/projects-programs/community-development.jpg',
    href: '/community-development',
  },
  {
    title: 'Education',
    image: '/images/projects-programs/matenadaran-1.jpg',
    href: PROGRAMS_URL,
  },
  {
    title: 'Economic Development',
    image: '/images/projects-programs/economic-development.jpg',
    href: PROGRAMS_URL,
  },
  {
    title: 'Civil Society',
    image: '/images/projects-programs/civil-society-and-education.jpg',
    href: PROGRAMS_URL,
  },
  {
    title: 'Health',
    image: '/images/projects-programs/health-care-medical-programs.jpg',
    href: PROGRAMS_URL,
  },
  {
    title: 'Relief and Spiritual Uplift',
    image: '/images/projects-programs/rehab-cneter-for-children-5.jpg',
    href: PROGRAMS_URL,
  },
];

const PROGRAMS = [
  {
    title: 'Education',
    image: '/images/projects-programs/civil-society-and-education.jpg',
    text:
      'Civil Society and Education: Ensure quality education and ' +
      'participatory management in schools of Armenia.',
    href: PROGRAMS_URL,
  },
  {
    title: 'Health Care and Medical Programs',
    image: '/images/projects-programs/health-care-medical-programs.jpg',
    text:
      'Health Care and Medical Programs: Enhance mutual trust, respect ' +
      'and cooperation of health service providers and patients.',
    href: PROGRAMS_URL,
  },
  {
    title: 'Economic Development',
    image: '/images/projects-programs/economic-development.jpg',
    text:
      'Create employment for young people and farmers primarily in the ' + 'regions of Armenia.',
    href: PROGRAMS_URL,
  },
  {
    title: 'Community Development',
    image: '/images/projects-programs/community-development.jpg',
    text: 'Reinstate public solidarity in different regions of Armenia and Diaspora.',
    href: '/community-development',
  },
];

const Page = () => {
  return (
    <main>
      <Banner slides={SLIDES} href='/contact-us' />
      <CategoryList items={CATEGORIES} />
      <AboutSection
        image='/images/pages/about/frame-aboutus.jpeg'
        youtubeId='ZyGtplQueZM'
        label='About Us'
        title='Help Children by Collecting Priceless Contributions'
        text={
          'We help companies develop powerful corporate social ' +
          'responsibility, grantmaking, and employee engagement strategies. ' +
          'Our impact is about more than moving money to where it’s needed ' +
          'most. It’s also about helping non-profits.'
        }
        href='/about-us'
      />
      <FeatureList title='Programs and Projects' items={PROGRAMS} />
    </main>
  );
};

export default Page;
