export interface CounterItem {
  /**
   *  Row identifier assigned by Payload.
   * */
  id?: string | null;
  /**
   * Name of the bundled illustration.
   */
  icon: 'projects' | 'team' | 'reviews' | 'awards';
  /**
   * Target count.
   * */
  value: number;
  /** Caption below the count. */
  label: string;
}

export interface CounterSectionProps {
  /** Counters in display order. */
  items: readonly CounterItem[];
}
