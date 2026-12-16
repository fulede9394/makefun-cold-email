// Cold email formula: subject variants, opener, CTA, follow-up.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sections: string[] = [
  "SUBJECT (pick one):",
  "1. [FirstName], quick idea for [Company]",
  "2. [PainPoint] at [Company]?",
  "3. Saw [Trigger] — worth a look?",
  "4. [SimilarCompany] cut [Metric] by [Result]",
  "",
  "OPENER (fill the brackets, delete the rest):",
  "Hi [FirstName] — saw [Company] just [Trigger: hired / launched / expanded]. Teams at that stage usually tell us [PainPoint] starts eating [TimeOrMoney].",
  "",
  "BODY:",
  "[Product] helps [Role]s [Outcome] without [UsualHassle]. [SimilarCompany] used it to [Result] in [Timeframe]. Happy to show you the exact setup they used — no deck, just the workflow.",
  "",
  "CTA (one ask):",
  "Open to a 15-minute look on [Day] at [Time]? If not, reply \"send\" and I'll share the 2-minute teardown instead.",
  "",
  "— [YourName], [Title], [Product]",
  "",
  "FOLLOW-UP (3 days later, same thread):",
  "Hi [FirstName], floating this up — most [Role]s reply after seeing how [SimilarCompany] handled [PainPoint]. Want me to send that one-pager, or is [PainPoint] not a priority this quarter?",
];

const letter = sections.join("\n");

if (letter.length > 1000) {
  throw new Error(`formula is ${letter.length} chars, cap is 1000`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), letter + "\n", "utf8");
console.log(`wrote ${letter.length} chars`);
console.log("swap brackets, keep the ask singular, send before lunch");
