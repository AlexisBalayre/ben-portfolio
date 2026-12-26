// La configuration d'ESLint, au format plat. Depuis Next.js 16, `next lint`
// n'existe plus et `next build` ne relit plus le style du code : c'est
// `yarn lint` qui s'en charge, et la CI le lance avant le build.
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
    ...nextVitals,
    // Les dossiers que `eslint-config-next` ignore par defaut, redits ici pour
    // qu'ils restent ignores si une regle d'ignorance s'ajoute un jour. Yarn est
    // versionne avec le projet : son fichier n'est pas a relire.
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', '.yarn/**']),
]);

export default eslintConfig;
