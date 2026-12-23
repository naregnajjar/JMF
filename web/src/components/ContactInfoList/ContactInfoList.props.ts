import type { ContactInfoItemProps } from '../ContactInfoItem/ContactInfoItem.props';

export interface ContactInfoListEntry extends ContactInfoItemProps {
  /**
   * Stable identifier for this contact.
   * */
  id: string;
}

export interface ContactInfoListProps {
  /**
   * Contacts in display order.
   * */
  items: readonly ContactInfoListEntry[];
}
