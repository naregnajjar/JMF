import clsx from 'clsx';
import { useId } from 'react';

import type { TextareaProps } from './Textarea.props';

import styles from './Textarea.module.css';

export const Textarea = (props: TextareaProps) => {
  const { label, id, className, isResizable = true, ...rest } = props;
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className={styles.field}>
      {label && (
        <label
          className={clsx('form-label d-block small fw-medium mb-1', styles.label)}
          htmlFor={textareaId}
        >
          {label}
        </label>
      )}
      <textarea
        className={clsx(
          'form-control rounded-5 fw-medium p-3',
          styles.textarea,
          !isResizable && styles.fixedSize,
          className,
        )}
        id={textareaId}
        {...rest}
      />
    </div>
  );
};
