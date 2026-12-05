import "~~/src/styles/globals.css";
import type { AppProps } from "next/app";
import { Header } from "~~/src/components/Header";
import { MetaHeader, type PageKey } from "~~/src/components/MetaHeader";
import { Footer } from "~~/src/components/Footer";
import ErrorBoundary from "~~/src/components/ErrorBoundary";
import localFont from 'next/font/local';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useRouter } from 'next/router';

import { appWithTranslation } from 'next-i18next';

// Police auto-hébergée : fichier variable (wght 200-800), sous-ensemble latin.
// Évite tout appel à Google Fonts, au build comme chez le visiteur.
const jakarta = localFont({
  src: '../fonts/PlusJakartaSans-latin-variable.woff2',
  weight: '200 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-jakarta',
});

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, transition: { duration: 0.2, ease: [0.55, 0, 1, 0.45] } },
};

const curtainVariants = {
  initial: { scaleX: 0, originX: 0 },
  animate: { scaleX: 1, originX: 0, transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1] } },
  exit:    { scaleX: 0, originX: 1, transition: { duration: 0.3, ease: [0.76, 0, 0.24, 1], delay: 0.05 } },
};

const PortfolioWebApp = ({ Component, pageProps }: AppProps) => {
  const router = useRouter();
  return (
    <MotionConfig reducedMotion="user">
      <div className={`flex flex-col min-h-screen overflow-x-clip ${jakarta.variable} font-sans`}>
        <MetaHeader page={(router.pathname.split("/")[1] || "home") as PageKey} />
        <Header />
        <ErrorBoundary>
          <main className="relative flex flex-col flex-1 overflow-x-clip">
            {/* initial={false} : pas de fondu au premier chargement. Sans lui,
                la page était servie à opacité 0 et restait blanche jusqu'à la
                fin du JavaScript. Les transitions entre pages restent. */}
            <AnimatePresence initial={false} mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
              <motion.div
                key={router.route}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex-1 flex flex-col"
              >
                {/* Rideau de transition */}
                <motion.div
                  className="fixed inset-0 z-[100] bg-primary pointer-events-none"
                  variants={curtainVariants}
                  initial="initial"
                  animate="exit"
                />
                <Component {...pageProps} />
              </motion.div>
            </AnimatePresence>
          </main>
        </ErrorBoundary>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default appWithTranslation(PortfolioWebApp);
