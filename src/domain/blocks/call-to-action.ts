import type { ButtonLink } from '../navigation/button';

export interface CallToActionContent {
  title: string;
  accent?: string | undefined;
  text?: string | undefined;
  buttons: ButtonLink[];
  dark?: boolean | undefined;
  decorationColor?: 'normal' | 'kaki' | undefined;
}
