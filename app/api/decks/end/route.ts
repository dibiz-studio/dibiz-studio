import { endView } from "@/lib/private-decks/access";

/** Called when a viewing session times out, so the next open needs the code/link again and is counted. */
export async function POST() {
  await endView();
  return Response.json({ ok: true });
}
