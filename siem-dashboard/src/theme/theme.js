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
      50: '#e6f3ff',
      100: '#b3d9ff',
      200: '#80bfff',
      300: '#4da6ff',
      400: '#1a8cff',
      500: '#0077cc',
      600: '#0066b3',
      700: '#005599',
      800: '#004480',
      900: '#003366',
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
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.600',
          },
          _active: {
            bg: 'brand.700',
          },
        },
        ghost: {
          color: 'gray.300',
          _hover: {
            bg: 'gray.700',
            color: 'gray.200',
          },
          _active: {
            bg: 'gray.800',
          },
        },
        outline: {
          borderColor: 'gray.600',
          color: 'gray.300',
          _hover: {
            bg: 'gray.700',
            borderColor: 'gray.500',
          },
          _active: {
            bg: 'gray.800',
          },
        },
        success: {
          bg: 'green.600',
          color: 'white',
          _hover: {
            bg: 'green.700',
          },
          _active: {
            bg: 'green.800',
          },
        },
        secondary: {
          bg: 'gray.600',
          color: 'white',
          _hover: {
            bg: 'gray.700',
          },
          _active: {
            bg: 'gray.800',
          },
        },
      },
      baseStyle: {
        transition: 'all 0.2s ease',
        _hover: {
          transform: 'translateY(-1px)',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          bg: '#0f0f10',
          borderColor: '#161616',
          boxShadow: '0 6px 18px rgba(0, 119, 204, 0.04)',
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
            boxShadow: '0 0 12px rgba(0, 119, 204, 0.14)',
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
          color: 'white',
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
