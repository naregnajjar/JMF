import { ReactNode } from 'react';

export interface ContactInfoItemProps {
  /**
   * Heading for the contact details.
   * */
  title: string;
  /**
   * Icon displayed beside the contact details.
   * */
  icon: ReactNode;
  /**
   * Contact details displayed below the heading.
   * */
  children: ReactNode;
}
