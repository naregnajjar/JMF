import type { ComponentPropsWithRef } from 'react';

export interface InputProps extends ComponentPropsWithRef<'input'> {
  /**
   * Visible label associated with the input.
   * */
  label?: string;
  /**
   * Visual style of the input. Defaults to primary.
   * */
  appearance?: 'primary' | 'secondary';
}
