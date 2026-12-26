/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			backdropBlur: {
				sm: '4px',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				blink: {
					'0%, 49%': { opacity: '1' },
					'50%, 100%': { opacity: '0' },
				},
			},
			animation: {
				float: 'float 5s ease-in-out infinite',
				blink: 'blink 1s step-end infinite',
			},
		},
	},
	plugins: [],
}
