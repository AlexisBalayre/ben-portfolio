import "~~/src/styles/globals.css";
import type { AppProps } from "next/app";
import { Header } from "~~/src/components/Header";
import { MetaHeader, type PageKey } from "~~/src/components/MetaHeader";
import { Footer } from "~~/src/components/Footer";
import ErrorBoundary from "~~/src/components/ErrorBoundary";
import localFont from 'next/font/local';
import { MotionConfig, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { useState } from 'react';

import { appWithTranslation } from 'next-i18next/pages';

// Police auto-hébergée : fichier variable (wght 200-800), sous-ensemble latin.
// Évite tout appel à Google Fonts, au build comme chez le visiteur.
const jakarta = localFont({
  src: '../fonts/PlusJakartaSans-latin-variable.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
});

const PortfolioWebApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();

  // Vrai dès qu'on a changé de page une fois. La première page affichée ne
  // s'anime pas : sans cela, elle serait servie à opacité 0 et resterait
  // blanche jusqu'à la fin du JavaScript.
  const [visit, setVisit] = useState({ route: router.route, hasNavigated: false });
  if (visit.route !== router.route) setVisit({ route: router.route, hasNavigated: true });

  return (
    <MotionConfig reducedMotion="user">
      <div className={`flex flex-col min-h-screen overflow-x-clip ${jakarta.variable} font-sans`}>
        <MetaHeader page={(router.pathname.split("/")[1] || "home") as PageKey} />
        <Header />
        <ErrorBoundary>
          <main id="contenu" tabIndex={-1} className="relative flex flex-col flex-1 overflow-x-clip focus:outline-hidden">
            {/* La nouvelle page apparaît en fondu, l'ancienne part aussitôt. Pas
                d'animation de sortie : elle retenait l'ancienne page à l'écran
                pendant que Next cherchait déjà l'ancre ou la position à
                rétablir, et le visiteur arrivait en haut dans tous les cas. */}
            <motion.div
              key={router.route}
              initial={visit.hasNavigated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex-1 flex flex-col"
            >
              <Component {...pageProps} />
            </motion.div>
          </main>
        </ErrorBoundary>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default appWithTranslation(PortfolioWebApp);
