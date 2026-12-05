import React, { useEffect } from "react";

/**
 * Check if a click was made outside the passed ref
 */
export const useOutsideClick = (ref: React.RefObject<HTMLDivElement>, callback: { (): void }) => {
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) {
        return;
      }

      // Une cible retirée du document pendant le clic n'est pas « dehors » :
      // c'est l'icône du bouton remplacée au moment même où il bascule
      // (hamburger vers croix). Sans ce garde, le menu mobile se refermait
      // aussitôt ouvert.
      if (!event.target.isConnected) {
        return;
      }

      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    }

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [ref, callback]);
};
