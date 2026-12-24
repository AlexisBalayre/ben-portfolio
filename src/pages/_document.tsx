import { Html, Head, Main, NextScript } from 'next/document';

// `data-scroll-behavior="smooth"` : globals.css pose un défilement doux sur
// `html`, pour les ancres. Depuis Next.js 16, c'est cet attribut qui demande à
// Next de le suspendre le temps d'un changement de page, comme il le faisait
// seul avant. Sans lui, les liens qui laissent Next remonter la page (ceux
// sans `scroll={false}`) la feraient remonter en glissant.
export default function Document() {
  return (
    <Html data-scroll-behavior="smooth">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
