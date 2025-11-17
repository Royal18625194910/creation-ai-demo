import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: ['class'],
    content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
      fontFamily: {
        'primary': ['var(--font-eina)', 'system-ui', 'sans-serif'],
        'stroke': ['strokeWeight(var)', 'system-ui', 'sans-serif'],
      },
      fontVariationSettings: {
        'normal': '"wght" 60, "slnt" 0',
        'medium': '"wght" 80, "slnt" 0',
        'semibold': '"wght" 120, "slnt" 0',
        'italic': '"wght" 60, "slnt" 12',
        'medium-italic': '"wght" 80, "slnt" 12',
        'semibold-italic': '"wght" 120, "slnt" 12',
      },
      fontWeight: {
        '60': 'normal',
        '80': 'medium',
        '120': 'semibold',
      },
      fontStyle: {
        'normal': 'normal',
        'italic': 'italic',
      },
      backgroundImage: {
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      borderRadius: {
        'btn': '50px',
        'input': '0px',
        'card': '1rem',
        'lg': 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
      },
      height: {
        'btn': '35px',
        'input': '50px',
      },
      colors: {
        // Creaition Design System Colors
        'creation': {
          'primary-grey': '#efefee',
          'secondary-grey': '#bebebe',
          'background': '#f0f0f0',
          'white': '#ffffff',
          'black': '#000000',
          'text': '#000000',
        },
        // Legacy system for compatibility
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
}
export default config
