import type { ComponentPropsWithRef, ReactNode } from 'react';

type InputProps = ComponentPropsWithRef<'input'>;

export interface CheckProps extends Omit<InputProps, 'type' | 'children'> {
  /**
   * Visible label associated with the checkbox.
   * */
  label: ReactNode;
}
