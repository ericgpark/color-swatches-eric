export interface Color {
  hex: string;
  name: string;
};

export interface Hsl {
  hue: number;
  saturation: number;
  lightness: number;
};

export interface ColorCache {
  [key: string]: Color;
}