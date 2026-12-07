import { MODES, participantNames, runMode, type Mode, type StepEvent } from "@/lib/ai/orchestrator";
import { isProfileId } from "@/lib/ai/profiles";
import { errorMessage } from "@/lib/ai/providers";

const MAX_PROMPT_CHARS = 4000;

/** Seznam AI, ki imajo nastavljen ključ (sami ključi se nikoli ne pošljejo brskalniku). */
export async function GET() {
  return Response.json({ participants: await participantNames() });
}

/**
 * Vrne tok NDJSON (ena JSON vrstica na dogodek), da brskalnik sproti prikaže
 * odgovore posameznih AI in na koncu skupni odgovor.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const mode = body?.mode as Mode | undefined;
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  const profile = body?.profile ?? "splosno";

  if (!mode || !MODES.includes(mode)) {
    return Response.json({ error: "Neznan način dela." }, { status: 400 });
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

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const emit = (event: StepEvent) =>
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      await runMode(mode, profile, prompt, emit, (e) => errorMessage(e, `ai/${mode}`));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
