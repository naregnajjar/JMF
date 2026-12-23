import type { ComponentPropsWithRef } from 'react';

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  /**
   * Visible label associated with the textarea.
   * */
  label?: string;
  /**
   * Allows vertical resizing. Defaults to true.
   * */
  isResizable?: boolean;
}
