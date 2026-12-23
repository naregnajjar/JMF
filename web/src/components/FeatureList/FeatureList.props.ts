import type { FeatureCardProps } from '../FeatureCard/FeatureCard.props';

export interface FeatureListProps {
  /** Heading above the cards. */
  title: string;
  /** Programs, projects or services in display order. */
  items: readonly FeatureCardProps[];
  /** Presentation of the collection. */
  layout?: 'grid' | 'carousel';
}
