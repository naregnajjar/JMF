export interface BannerSlide {
  /** Background photo URL. */
  image: string;
  /** Main heading of this slide. */
  title: string;
  /** Supporting text below the heading. */
  description: string;
  /** Call to action text. */
  buttonLabel: string;
}

export interface BannerProps {
  /** Slides in presentation order. */
  slides: readonly BannerSlide[];
  /** Shared destination for all slide buttons. */
  href: string;
}
