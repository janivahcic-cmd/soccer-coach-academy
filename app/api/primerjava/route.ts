import { PROFILES, isProfileId } from "@/lib/ai/profiles";
import { askModel, errorMessage, isProviderId } from "@/lib/ai/providers";

const MAX_PROMPT_CHARS = 4000;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const provider = body?.provider;
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  const profile = body?.profile ?? "splosno";

  if (!isProviderId(provider)) {
    return Response.json({ error: "Neznan ponudnik." }, { status: 400 });
  }
  if (!isProfileId(profile)) {
    return Response.json({ error: "Neznano področje." }, { status: 400 });
  }
  if (!prompt) {
    return Response.json({ error: "Vprašanje je prazno." }, { status: 400 });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return Response.json(
      { error: `Vprašanje je predolgo (največ ${MAX_PROMPT_CHARS} znakov).` },
      { status: 400 },
    );
  }

  const started = Date.now();
  try {
    // Vsi ponudniki dobijo isto sistemsko navodilo izbranega področja, da je primerjava poštena.
    const expertRule =
      "Najprej ugotovi, kateri strokovnjak bi na to vprašanje odgovoril najbolje (čim bolj specifično), " +
      "in odgovori v njegovi vlogi – na ravni vodilnih strokovnjakov v tej stroki, z utemeljitvami.";
    const result = await askModel(provider, { system: `${expertRule}\n\n${PROFILES[profile].system}`, prompt });
    return Response.json({ ...result, ms: Date.now() - started });
  } catch (error) {
    return Response.json(
      { error: errorMessage(error, `primerjava/${provider}`), ms: Date.now() - started },
      { status: 502 },
    );
  }
}
