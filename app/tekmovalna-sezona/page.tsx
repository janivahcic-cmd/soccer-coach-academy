import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ProgramVaj from "../components/ProgramVaj";

export const metadata: Metadata = { title: `Tekmovalna sezona – ${IME_STRANI}` };

export default function TekmovalnaSezona() {
  return (
    <>
      <Navbar />
      <main id="tekmovalna-sezona" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <ProgramVaj od="2027-03-14" doDatum="2027-06-30" naslov="Tekmovalna sezona" nadnaslov="Pomlad 2027 · P1–P13" uvod="Vsi treningi pomladi P1–P13: po datumih ali po namenu vaj" />
      </main>
    </>
  );
}
