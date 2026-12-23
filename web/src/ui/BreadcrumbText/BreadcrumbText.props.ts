export interface BreadcrumbTextItem {
  /**
   * The navigation item label.
   * */
  label: string;
  /**
   * The path the navigation item links to.
   * */
  href?: string;
}

export interface BreadcrumbTextProps {
  /**
   * The current page title.
   * */
  title: string;
  /**
   * The navigation items preceding the current page.
   * */
  breadcrumbs: readonly BreadcrumbTextItem[];
  /**
   * The heading ID used to associate this component with an external section.
   * */
  headingId?: string;
  /**
   * An additional CSS class for the root element.
   * */
  className?: string;
}
