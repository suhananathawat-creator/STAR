export enum CardColor {
  White = 'white',
  Lime = 'lime',
  Black = 'black',
  DarkGrey = 'darkgrey'
}

export enum CardStyle {
  Glyph = 'glyph',
  TextGrid = 'text_grid',
  Pattern = 'pattern',
  Logo = 'logo'
}

export interface TypeCardData {
  id: string;
  color: CardColor;
  style: CardStyle;
  mainText?: string;
  subText?: string;
  rotationOffset?: number; // Manual tweak if needed
}