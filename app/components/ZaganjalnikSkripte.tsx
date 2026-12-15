"use client";
import { useEffect } from "react";

/**
 * Zažene vanilla skripto po hidraciji (Next.js). Ista koda je v HTML kot
 * <script type="text/plain" data-artifact-skripta>; scripts/build-artifact.mjs jo
 * v samostojnem artifaktu (brez Reacta) spremeni v navaden <script>.
 */
export default function ZaganjalnikSkripte({ koda }: { koda: string }) {
  useEffect(() => {
    new Function(koda)();
  }, [koda]);
  return <script type="text/plain" data-artifact-skripta="" dangerouslySetInnerHTML={{ __html: koda }} />;
}
