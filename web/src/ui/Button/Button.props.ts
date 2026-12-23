import type Link from 'next/link';
import type { ComponentPropsWithRef, ReactNode } from 'react';

interface CommonProps {
  /**
   * Content displayed inside the button or link.
   * */
  children: ReactNode;
  /**
   * Visual style of the button.
   * */
  appearance?: 'primary' | 'secondary';
  /**
   * Whether the button fills the width of its container.
   * */
  isFullWidth?: boolean;
  /**
   * Overrides the default arrow. Pass null to hide it.
   * */
  icon?: ReactNode;
  /**
   * Position of the icon relative to the content.
   * */
  iconPosition?: 'left' | 'right';
}

export interface NativeButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'disabled'> {
  /**
   * Renders a native button by default.
   * */
  as?: 'button';
  /**
   * Whether the button is disabled.
   * */
  isDisabled?: boolean;
  /**
   * Only links accept a destination.
   * */
  href?: string;
}

export interface AnchorProps extends ComponentPropsWithRef<'a'> {
  /**
   * Renders a native anchor.
   * */
  as: 'a';
}

export interface NextLinkProps extends Omit<ComponentPropsWithRef<typeof Link>, 'as'> {
  /**
   * Renders a Next.js Link for client-side navigation.
   * */
  as: 'link';
}

export type ButtonProps =
  (CommonProps & NativeButtonProps) | (CommonProps & AnchorProps) | (CommonProps & NextLinkProps);
