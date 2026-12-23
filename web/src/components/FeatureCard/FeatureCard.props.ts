export interface FeatureCardProps {
  /** Card heading. */
  title: string;
  /** Short description. */
  text: string;
  /** Destination for both links. */
  href: string;
  /** Photo or icon URL. */
  image: string;
  /** Show the image as a small white icon on a colored background. */
  imageType?: 'photo' | 'icon';
  /** Action label. */
  buttonLabel?: string;
}
