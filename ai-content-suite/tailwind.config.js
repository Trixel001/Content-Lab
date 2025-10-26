/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// Design System Colors
				primary: {
					50: '#EEF2FE',
					100: '#DCE5FD',
					400: '#6B85F9',
					500: '#4A6CF7',
					600: '#3A54D8',
					700: '#2A3FB9',
					DEFAULT: '#4A6CF7',
					foreground: '#FFFFFF',
				},
				secondary: {
					50: '#FEF7EC',
					100: '#FDEED9',
					400: '#FAB647',
					500: '#F9A826',
					600: '#D88E1A',
					700: '#B7750E',
					DEFAULT: '#F9A826',
					foreground: '#FFFFFF',
				},
				neutral: {
					50: '#F5F7FA',
					100: '#E8ECF1',
					200: '#D1D7E0',
					400: '#94A3B8',
					600: '#475569',
					800: '#1E293B',
					900: '#0F172A',
				},
				dark: {
					bg: '#121212',
					surface: '#1E1E1E',
					'surface-elevated': '#2A2A2A',
					'text-primary': '#FFFFFF',
					'text-secondary': '#B0B0B0',
					border: '#333333',
				},
				semantic: {
					success: '#10B981',
					warning: '#F59E0B',
					error: '#EF4444',
					info: '#3B82F6',
				},
				// Tailwind defaults
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
			},
			fontFamily: {
				heading: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
				body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
				mono: ['JetBrains Mono', 'Consolas', 'monospace'],
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
			},
			fontSize: {
				xs: ['0.75rem', { lineHeight: '1.2' }],
				sm: ['0.875rem', { lineHeight: '1.5' }],
				base: ['1rem', { lineHeight: '1.5' }],
				lg: ['1.125rem', { lineHeight: '1.5' }],
				xl: ['1.25rem', { lineHeight: '1.2' }],
				'2xl': ['1.5rem', { lineHeight: '1.2' }],
				'3xl': ['1.875rem', { lineHeight: '1.2' }],
				'4xl': ['2.25rem', { lineHeight: '1.2' }],
				'5xl': ['3rem', { lineHeight: '1.2' }],
				'6xl': ['3.75rem', { lineHeight: '1.2' }],
			},
			spacing: {
				1: '0.5rem',   // 8px
				2: '1rem',     // 16px
				3: '1.5rem',   // 24px
				4: '2rem',     // 32px
				5: '2.5rem',   // 40px
				6: '3rem',     // 48px
				8: '4rem',     // 64px
				10: '5rem',    // 80px
			},
			borderRadius: {
				sm: '8px',
				md: '12px',
				lg: '16px',
				xl: '24px',
				full: '9999px',
			},
			boxShadow: {
				sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
				md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
				lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
				xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
				primary: '0 8px 16px rgba(74, 108, 247, 0.25)',
				secondary: '0 8px 16px rgba(249, 168, 38, 0.25)',
			},
			transitionDuration: {
				fast: '150ms',
				normal: '250ms',
				slow: '400ms',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-4px)' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 2s ease-in-out infinite',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
