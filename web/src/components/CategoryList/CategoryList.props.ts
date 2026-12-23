import type { CategoryItemProps } from '../CategoryItem/CategoryItem.props';

export interface CategoryListProps {
  /** Section heading and carousel label. */
  title?: string;
  /** Categories in display order. */
  items: readonly CategoryItemProps[];
}
