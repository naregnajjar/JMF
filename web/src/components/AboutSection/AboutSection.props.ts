export interface AboutSectionProps {
  /** Video cover URL. */
  image: string;
  /** YouTube video identifier. */
  youtubeId: string;
  /** Short label above the heading. */
  label: string;
  /** Section heading. */
  title: string;
  /** Introductory paragraph. */
  text: string;
  /** Destination of the main action. */
  href: string;
  /** Main action label. */
  buttonLabel?: string;
}
