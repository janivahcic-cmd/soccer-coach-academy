import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ProgramVaj from "../components/ProgramVaj";
import KondicijaFaza1 from "../components/KondicijaFaza1";

export const metadata: Metadata = { title: `Zimske priprave – ${IME_STRANI}` };

export default function ZimskePriprave() {
  return (
    <>
      <Navbar />
      <main id="zimske-priprave" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <ProgramVaj od="2027-01-11" doDatum="2027-03-13" naslov="Zimske priprave" nadnaslov="Priprave 11. 1. – 13. 3. 2027" uvod="Vsi treningi priprav T1–T9: po datumih ali po namenu vaj" />
        <KondicijaFaza1 />
      </main>
    </>
  );
}
