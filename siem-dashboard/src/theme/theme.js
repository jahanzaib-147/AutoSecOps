import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  colors: {
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
    },
    brand: {
      50: '#e6ffff',
      100: '#ccffff',
      200: '#99ffff',
      300: '#66ffff',
      400: '#33ffff',
      500: '#00ffff',
      600: '#00e6e6',
      700: '#00bfbf',
      800: '#008f8f',
      900: '#005f5f',
    },
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    critical: '#dc2626',
  },
  styles: {
    global: {
      body: {
        bg: '#0a0a0a',
        color: 'gray.100',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      },
      html: {
        scrollBehavior: 'smooth',
      },
    },
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'brand',
      },
      variants: {
        solid: {
          bg: 'brand.600',
          color: 'white',
          _hover: {
            bg: 'brand.700',
          },
          _active: {
            bg: 'brand.800',
          },
        },
        ghost: {
          color: 'gray.300',
          _hover: {
            bg: 'gray.800',
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: '#0f0f10',
          borderColor: '#161616',
          boxShadow: '0 6px 18px rgba(0, 255, 255, 0.04)',
          borderWidth: '1px',
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          bg: '#0f0f10',
          borderColor: '#161616',
          color: 'gray.100',
          _placeholder: {
            color: '#6b7280',
          },
          _focus: {
            borderColor: 'brand.500',
            boxShadow: '0 0 12px rgba(0, 255, 255, 0.14)',
          },
        },
      },
    },
    Badge: {
      variants: {
        critical: {
          bg: 'danger',
          color: 'white',
        },
        high: {
          bg: 'warning',
          color: 'white',
        },
        medium: {
          bg: 'brand.500',
          color: '#001212',
        },
        low: {
          bg: 'success',
          color: 'white',
        },
      },
    },
  },
  fonts: {
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    heading: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
});

export default theme;
