import type { BreadcrumbTextItem } from '../../ui/BreadcrumbText/BreadcrumbText.props';

export interface PageBreadcrumbProps {
  /**
   * The page title displayed in the banner.
   * */
  title: string;
  /**
   * The navigation items preceding the current page.
   * */
  breadcrumbs: readonly BreadcrumbTextItem[];
  /**
   * The path to the banner's background image.
   * */
  backgroundImage: string;
  /**
   * An additional CSS class for the banner.
   * */
  className?: string;
}
