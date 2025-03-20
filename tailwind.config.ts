
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
        coral: "#8B5CF6",
        softPeach: "#F7F2FF",
        peach: {
          50: "#FFEEE7",
          100: "#FFDECE",
          200: "#FDC8A7",
          300: "#FBB080",
          400: "#F9985A",
          500: "#F88033",
          600: "#D6682B",
          700: "#B55022",
          800: "#93381A",
          900: "#722012",
        },
        purple: {
          50: "#F7F2FF",
          100: "#E9E0FF",
          200: "#D6BCFA",
          300: "#B794F4",
          400: "#9B87F5",
          500: "#8B5CF6",
          600: "#7E69AB",
          700: "#6E59A5",
          800: "#553C9A",
          900: "#44337A",
        },
        passportOrange: {
          400: "#9B87F5",
          500: "#8B5CF6",
          600: "#7E69AB"
        },
        night: {
          800: "#222532",
          900: "#1A1F2C"
        }
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideInRight: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        }
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fadeIn 0.5s ease-in-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'shimmer': 'shimmer 2s infinite linear'
			},
      boxShadow: {
        'soft': '0 10px 25px -3px rgba(0, 0, 0, 0.05)',
        'card': '0 2px 20px rgba(0, 0, 0, 0.08)',
        'card-purple': '0 2px 20px rgba(139, 92, 246, 0.25)',
        'card-peach': '0 2px 20px rgba(248, 128, 51, 0.25)',
        'card-white': '0 2px 20px rgba(139, 92, 246, 0.15)',
        'button': '0 4px 14px rgba(139, 92, 246, 0.4)',
        'button-peach': '0 4px 14px rgba(248, 128, 51, 0.4)',
        'button-purple': '0 4px 14px rgba(139, 92, 246, 0.4)',
        'glow': '0 0 15px rgba(139, 92, 246, 0.5)',
        'glow-peach': '0 0 15px rgba(248, 128, 51, 0.5)',
        'glow-purple': '0 0 15px rgba(139, 92, 246, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-peach': 'linear-gradient(135deg, #FFEEE7 0%, #F9985A 100%)',
        'gradient-passport': 'linear-gradient(135deg, #9B87F5 0%, #7E69AB 100%)',
        'gradient-passport-purple': 'linear-gradient(135deg, #9B87F5 0%, #8B5CF6 100%)',
        'gradient-passport-peach': 'linear-gradient(135deg, #FBB080 0%, #F88033 100%)',
        'shimmer': 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%)',
      },
      backdropFilter: {
        'blur-strong': 'blur(16px)',
      },
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
