import type { ContactInfoItemProps } from './ContactInfoItem.props';

import styles from './ContactInfoItem.module.css';

export const ContactInfoItem = ({ title, icon, children }: ContactInfoItemProps) => {
  return (
    <li className={`d-flex align-items-center gap-3 rounded-4 ${styles.item}`}>
      <span
        aria-hidden='true'
        className={`d-flex align-items-center justify-content-center
          flex-shrink-0 rounded-circle text-white ${styles.icon}`}
      >
        {icon}
      </span>
      <div className={styles.content}>
        <h3 className={`fs-5 mb-1 ${styles.title}`}>{title}</h3>
        <div className={`fw-medium ${styles.details}`}>{children}</div>
      </div>
    </li>
  );
};
