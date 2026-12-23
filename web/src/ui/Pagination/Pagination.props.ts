export interface PaginationProps {
  /**
   * One-based index of the current page.
   * */
  currentPage: number;
  /**
   * Total number of pages.
   * */
  totalPages: number;
  /**
   * Builds a page URL, including any filters that should be preserved.
   * */
  getPageHref?: (page: number) => string;
  /**
   * Additional classes for the navigation element.
   * */
  className?: string;
  /**
   * Accessible name for the navigation landmark.
   * */
  ariaLabel?: string;
}
