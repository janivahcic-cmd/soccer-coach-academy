/** Povezava do PDF dokumenta (Google Drive). V natisnjenem PDF-ju je skrita. */
export default function PdfGumb({ href, oznaka = "Odpri PDF" }: { href?: string; oznaka?: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500 print:hidden"
    >
      📄 {oznaka} <span className="text-xs font-normal text-blue-100">(Google Drive)</span>
    </a>
  );
}
