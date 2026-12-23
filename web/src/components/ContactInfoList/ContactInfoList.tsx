import { ContactInfoItem } from '../ContactInfoItem/ContactInfoItem';

import type { ContactInfoListProps } from './ContactInfoList.props';

import styles from './ContactInfoList.module.css';

export const ContactInfoList = ({ items }: ContactInfoListProps) => {
  return (
    <ul className={`d-grid gap-4 list-unstyled mb-0 ${styles.list}`}>
      {items.map(({ id, ...contact }) => {
        return <ContactInfoItem key={id} {...contact} />;
      })}
    </ul>
  );
};
