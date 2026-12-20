/** Gumb za PDF: lokalni PDF (/pdf/...) se prenese v napravo, drugače odpre Google Drive. */
export default function PdfGumb({ href, oznaka = "Odpri PDF", ime, id }: { href?: string; oznaka?: string; ime?: string; id?: string }) {
  if (!href) return null;
  const lokalno = href.startsWith("/pdf/");
  return (
    <span id={id} className="mt-4 inline-flex flex-wrap items-center gap-2 print:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-pdf-prenos={lokalno ? ime ?? href.split("/").pop() : undefined}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500"
      >
        📄 {oznaka} <span className="text-xs font-normal text-blue-100">{lokalno ? "(prenos)" : "(Google Drive)"}</span>
      </a>
      {lokalno && <span data-pdf-stanje="" className="text-xs text-slate-400" />}
    </span>
  );
}
