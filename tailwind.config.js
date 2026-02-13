/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Cairo', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                    DEFAULT: '#2563eb', // Royal Medical Blue
                },
                accent: {
                    DEFAULT: '#00D4AA', // Secondary Teal
                    hover: '#00B894',
                    light: '#E6FBFA',
                },
                secondary: {
                    DEFAULT: '#64748b', // Slate for text/neutrals
                    50: '#f8fafc',
                    100: '#f1f2f4',
                    200: '#e2e8f0',
                },
                success: '#10B981',
                warning: '#F59E0B',
                danger: '#EF4444',
            },
            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
                '30': '7.5rem',
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                'premium': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
            },
            borderRadius: {
                'button': '8px',
                'card': '16px',
            }
        },
    },
    plugins: [],
}
