import { OBDOBJA_SEZONE, type ObdobjeOpis } from "@/lib/obdobja";

/** Majhna barvna značka obdobja. */
export function ObdobjeZnacka({ o, kratko = true }: { o: ObdobjeOpis; kratko?: boolean }) {
  return <span className={`inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${o.znacka}`}>{kratko ? o.kratko : o.ime}</span>;
}

/** Legenda treh barv. */
export function ObdobjaLegenda({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-300 ${className}`}>
      {Object.values(OBDOBJA_SEZONE).map((o) => (
        <span key={o.kljuc} className="inline-flex items-center gap-1.5"><span className={`h-3 w-3 rounded-sm ${o.pika}`} /><b className="text-slate-100">{o.ime}</b><span className="text-slate-400">{o.cas}</span></span>
      ))}
    </div>
  );
}

/** Širok trak na vrhu treninga. */
export function ObdobjeTrak({ o }: { o: ObdobjeOpis }) {
  return (
    <p className={`mt-3 flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-sm ${o.trak}`}>
      <span className={`h-3 w-3 rounded-sm ${o.pika}`} /><b>{o.ime}</b><span className="opacity-80">{o.cas} · {o.opis}</span>
    </p>
  );
}
