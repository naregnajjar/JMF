import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import Link from 'next/link';

import type { AnchorProps, ButtonProps, NativeButtonProps, NextLinkProps } from './Button.props';

import s from './Button.module.css';

export const Button = (props: ButtonProps) => {
  const {
    as,
    children,
    appearance = 'primary',
    isFullWidth = false,
    icon = <FontAwesomeIcon aria-hidden='true' icon={faArrowUp} className={s.arrow} />,
    iconPosition = 'right',
    className,
    ...rest
  } = props;

  const classes = clsx(
    s.button,
    s[appearance],
    isFullWidth && s.fullWidth,
    icon && (iconPosition === 'left' ? s.iconLeft : s.iconRight),
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className={s.icon}>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className={s.icon}>{icon}</span>}
    </>
  );

  if (as === 'link') {
    const linkProps = rest as Omit<NextLinkProps, 'as'>;

    return (
      <Link {...linkProps} className={classes}>
        {content}
      </Link>
    );
  }

  if (as === 'a') {
    const anchorProps = rest as Omit<AnchorProps, 'as'>;

    return (
      <a {...anchorProps} className={classes}>
        {content}
      </a>
    );
  }

  const {
    type = 'button',
    isDisabled = false,
    ...buttonProps
  } = rest as Omit<NativeButtonProps, 'as'>;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={isDisabled}
      className={clsx(classes, isDisabled && s.disabled)}
    >
      {content}
    </button>
  );
};
