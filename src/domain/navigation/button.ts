export type ButtonStyle = 'fullAcide' | 'fullDark' | 'fullLight' | 'fullPaleGreen' | 'borderAcide';

export interface ButtonLink {
  label: string;
  href: string;
  style?: ButtonStyle | undefined;
}

export interface Banner {
  title: string;
  accent?: string | undefined;
  button: ButtonLink;
}
