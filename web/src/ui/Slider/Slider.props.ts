export interface SliderItem {
  /**
   * Image URL relative to the site root.
   * */
  src: string;
  /**
   * Accessible name of the image.
   * */
  alt: string;
}

export interface SliderProps {
  /**
   * Ordered list of images.
   * */
  items: SliderItem[];
  /**
   * Accessible name for this carousel.
   * */
  label: string;
}
