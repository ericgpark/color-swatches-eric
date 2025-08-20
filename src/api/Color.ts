import axios from 'axios';
import type { Hsl, Color, ColorCache } from '../types/index';

// Create a color cache to store fetched colors
const colorCache: ColorCache = {};

const host: string = 'https://www.thecolorapi.com';

export default {
  async getColor(hsl: Hsl): Promise<Color> {
    // If color has already been fetched, return from cache
    const key = `${hsl.hue},${hsl.saturation},${hsl.lightness}`;

    if (colorCache[key]) {
      return colorCache[key];
    }

    // Fetch color from the Color API
    const endpoint = `/id?hsl=${hsl.hue},${hsl.saturation}%,${hsl.lightness}%`;

    let response;
    try {
      response = await axios.get(host + endpoint);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error fetching color:', error.message);
        throw new Error(error.response?.data.error ?? 'Unknown error');
      } else {
        console.error('Unexpected error:', error);
        throw error;
      }
    }

    const color: Color = {
      hex: response.data.hex.value,
      name: response.data.name.value,
    };

    // Cache the color
    colorCache[key] = color;

    return color;
  },
};
