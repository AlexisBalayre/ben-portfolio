/** @type {import('next').NextConfig} */

// Les en-tetes de securite, poses sur toutes les routes. Le site n'a ni API,
// ni formulaire, ni script tiers : la CSP peut donc rester serree. Le seul
// assouplissement est `unsafe-inline` sur les scripts, que Next impose tant
// que `__NEXT_DATA__` est injecte en ligne sans nonce, ce qui est le cas en
// Pages Router. `frame-ancestors 'none'` est ce qui ferme le clickjacking :
// il double X-Frame-Options, que les vieux navigateurs sont seuls a lire.
//
// HSTS n'est volontairement pas pose ici : Cloudflare, qui est devant Vercel,
// l'envoie deja. Deux sources pour un meme en-tete finissent par diverger.
const CSP = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
    { key: 'Content-Security-Policy', value: CSP },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
];

const nextConfig = {
    reactStrictMode: true,
    typescript: {
        ignoreBuildErrors: false,
    },
    // Next.js 16 compile avec Turbopack par defaut et refuse de demarrer
    // quand il trouve ce bloc sans qu'on lui ait dit quel compilateur prendre.
    // Les scripts `dev` et `build` de package.json passent donc `--webpack` :
    // le site reste compile comme avant la montee de version. Passer a
    // Turbopack revient a retirer ce bloc et les deux drapeaux, puis a relire
    // les pages a l'oeil, parce qu'il reecrit toute la feuille de style.
    webpack: config => {
        config.resolve.fallback = { fs: false, net: false, tls: false };
        return config;
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        qualities: [75, 80, 85, 90],
        // Les images de /public ne sont pas versionnees : sans ce plancher, Next
        // ne garde leur version optimisee que 60 s et la recalcule a chaque
        // visite espacee, d'ou le temps d'apparition. Un mois suffit : une image
        // remplacee change de nom, ou passe par un import statique (URL hachee).
        minimumCacheTTL: 2678400,
        // Pas de `remotePatterns` : toutes les images du site vivent dans
        // /public/assets/images. En autoriser un hote distant, meme le sien,
        // ouvre /_next/image comme proxy : n'importe qui peut alors faire
        // servir et optimiser par ce domaine une image qu'il choisit, aux
        // frais du plan Vercel. Si une image distante devient necessaire un
        // jour, la declarer avec un `pathname` precis, jamais un hote nu.
    },
    // /portfolio a vecu sur ce domaine : les liens entrants et le referencement
    // acquis partent vers le site de prestations plutot que vers un 404.
    async redirects() {
        return [
            { source: '/portfolio', destination: 'https://studio.benevolence.fr', permanent: true },
            { source: '/en/portfolio', destination: 'https://studio.benevolence.fr', permanent: true },
            // /prestation est devenue /benevolence le 05/12/2026, quand la page
            // est passee du seul studio a la marque entiere. Next prefixe la
            // source par chaque locale : /en/prestation suit aussi.
            { source: '/prestation', destination: '/benevolence', permanent: true },
        ];
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }];
    },
    i18n: {
        locales: ["en", "fr"],
        defaultLocale: "fr",
    },
};

export default nextConfig;
