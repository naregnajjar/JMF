export interface BlogItemProps {
  /** Author name without the "By" prefix. */
  author: string;
  /** ISO publication date or timestamp. */
  date: string;
  /** Article title. */
  title: string;
  /** Short article summary. */
  text: string;
  /** Destination shared by the photo, title and button. */
  href: string;
  /** Cover image URL. */
  image: string;
  /** Optional description of the cover photo. */
  imageAlt?: string;
}
