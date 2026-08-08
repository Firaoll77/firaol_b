// src/theme.js
import { extendTheme } from '@chakra-ui/react';

// Custom color palette matching Vision UI Dashboard Chakra
const colors = {
  primary: {
    50: '#e3f2ff',
    100: '#b3daff',
    200: '#80c2ff',
    300: '#4da9ff',
    400: '#1a91ff',
    500: '#0077e6', // main primary
    600: '#0065b4',
    700: '#004f82',
    800: '#003751',
    900: '#001f20',
  },
  secondary: {
    50: '#ffe8f0',
    100: '#ffb3c5',
    200: '#ff80a0',
    300: '#ff4d7a',
    400: '#ff1a55',
    500: '#e6003b',
    600: '#b40030',
    700: '#820024',
    800: '#510019',
    900: '#20000e',
  },
  gray: {
    50: '#f7fafc',
    100: '#edf2f7',
    200: '#e2e8f0',
    300: '#cbd5e0',
    400: '#a0aec0',
    500: '#718096',
    600: '#4a5568',
    700: '#2d3748',
    800: '#1a202c',
    900: '#171923',
  },
};

const fonts = {
  heading: `'Inter', sans-serif`,
  body: `'Inter', sans-serif`,
};

const theme = extendTheme({
  colors,
  fonts,
  components: {
    Button: {
      baseStyle: {
        borderRadius: '8px',
        fontWeight: '600',
      },
      variants: {
        solid: {
          bg: 'primary.500',
          color: 'white',
          _hover: { bg: 'primary.600' },
        },
      },
    },
  },
});

export default theme;
