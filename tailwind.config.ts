import type { Config } from 'tailwindcss'
import daisyui from 'daisyui'

/**
 * Direction artistique : bleu nuit, sobre.
 *
 * Trois surfaces seulement : papier (blanc), brume (gris bleuté très clair),
 * encre (bleu nuit). Les bleus sont choisis pour ce site, pas tirés de la
 * palette par défaut de Tailwind : marine pour les actions, ardoise pour les
 * accents, tous deux à plus de 4,5:1 sur le papier.
 */
const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/styles/**/*.{js,ts,jsx,tsx,mdx}',
        './public/assets/**/*.{js,ts,jsx,tsx,json,mdx}',
    ],
    daisyui: {
        themes: [
            {
                mytheme: {
                    "primary": "#1f3d7a",          // marine : actions principales, liens
                    "primary-content": "#ffffff",
                    "secondary": "#14213d",        // encre : surfaces sombres, pied de page
                    "secondary-content": "#ffffff",
                    "accent": "#3d5fa8",           // ardoise : échanges, repères
                    "accent-content": "#ffffff",
                    "neutral": "#14213d",
                    "base-100": "#ffffff",         // paper
                    "base-200": "#f3f5f8",         // brume
                    "base-300": "#e2e6ec",         // filets et bordures
                    "base-content": "#14213d",     // texte : encre plutôt que gris
                    "info": "#3abff8",
                    "success": "#36d399",
                    "warning": "#b45309",
                    "error": "#f87272",
                },
            },
            "corporate",
        ],
    },
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
            },
            letterSpacing: {
                eyebrow: '0.22em',
            },
            borderRadius: {
                card: '1rem',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic':
                    'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            keyframes: {
                'scroll-left-to-right': {
                    '0%': { transform: 'translateX(-50%)' },
                    '100%': { transform: 'translateX(0)' },
                },
            },
            animation: {
                'scroll-infinite': 'scroll-left-to-right 60s linear infinite',
            },
        },
    },
    plugins: [daisyui],
}
export default config
