import clsx from 'clsx';
import { useId } from 'react';

import type { CheckProps } from './Check.props';

import styles from './Check.module.css';

export const Check = (props: CheckProps) => {
  const { label, id, className, ...rest } = props;
  const generatedId = useId();
  const checkId = id ?? generatedId;

  return (
    <>
      <input
        {...rest}
        className={clsx('form-check-input', styles.input, className)}
        id={checkId}
        type='checkbox'
      />
      <label className={clsx('form-check-label small fw-medium', styles.label)} htmlFor={checkId}>
        {label}
      </label>
    </>
  );
};
