import PageBreadcrumb from '@/components/PageBreadcrumb/PageBreadcrumb';

import { SitePageLayoutProps } from './SitePageLayout.props';

import type { BreadcrumbTextItem } from '../../ui/BreadcrumbText/BreadcrumbText.props';
import type { FC } from 'react';

const SitePageLayout: FC<SitePageLayoutProps> = ({ children, title, backgroundImage }) => {
  const breadcrumbs: BreadcrumbTextItem[] = [{ label: 'Home', href: '/' }];

  return (
    <>
      <PageBreadcrumb backgroundImage={backgroundImage} breadcrumbs={breadcrumbs} title={title} />
      {children}
    </>
  );
};

export default SitePageLayout;
