import { ReactNode } from 'react';

export interface SitePageLayoutProps {
  /**
   * The page content.
   * */
  children: ReactNode;
  /**
   * The page title displayed in the banner.
   * */
  title: string;
  /**
   * The path to the banner's background image.
   * */
  backgroundImage: string;
}
