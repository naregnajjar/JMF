import clsx from 'clsx';
import { useId } from 'react';

import type { InputProps } from './Input.props';

import styles from './Input.module.css';

export const Input = (props: InputProps) => {
  const {
    label,
    id,
    className,
    name,
    onChange,
    onBlur,
    appearance = 'primary',
    type,
    placeholder,
    ref,
    ...rest
  } = props;
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={styles.field}>
      {label && (
        <label
          className={clsx('form-label d-block small fw-medium mb-1', styles.label)}
          htmlFor={inputId}
        >
          {label}
        </label>
      )}
      <input
        className={clsx(
          'form-control rounded-pill fw-medium',
          styles.input,
          styles[appearance],
          className,
        )}
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        ref={ref}
        {...rest}
      />
    </div>
  );
};
