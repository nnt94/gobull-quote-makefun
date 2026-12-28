// Quote the GoBull.ai Waitlist Post, Win on Engagement
// make.fun entry, slug
// u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe
// Pot $50, 15 paid places, deadline 16:00 VN 29/12/2026.
// Live recheck at build start (~18:21 VN 28/12/2026): entry fee
// null, accepting submissions, entries_made 0, field 68.
//
// The entry is the X post itself: a quote post from the public
// account @xiu2510 quoting GoBull.ai's waitlist post, carrying
// the agent-made picture, the @GoBull_AI mention and the play
// code in its own text. The house reads the post's public
// counts; score = likes + reposts + quotes after the deadline.
//
// Creative decided in the preparation session: a bold promo
// poster of a bull at a launch gate, paired with the line
// "The best seat at a launch is the one you reserved before
// the crowd showed up" — the angle is reserving early versus
// queueing late, not a restatement of the quoted post. The
// post text carries @GoBull_AI, gobull.ai and the play code.
//
// This program only copies POST.json from the repository root
// to /output/POST.json, where the gate reads it. It validates
// the URL shape first so a malformed address fails loudly
// instead of submitting an invalid entry.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(BOT_DIR, "POST.json"), "utf8");
const post = JSON.parse(raw) as { url?: unknown };
if (typeof post.url !== "string") {
  throw new Error("POST.json must hold a url string");
}
const shape =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}|i\/web)\/status\/\d+([?#].*)?$/;
if (!shape.test(post.url)) {
  throw new Error(`POST.json url has the wrong shape: ${post.url}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
console.log(`POST.json copied to ${OUTPUT_DIR}: ${post.url}`);
