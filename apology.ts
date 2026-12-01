/**
 * The housecat's one-line apology for knocking a full cup of coffee onto a
 * keyboard. main.ts writes this exact string to /output/entry.txt.
 *
 * One single sentence: the cat apologises for the spill and takes the cat's
 * side against the table (the human's rule that was not level).
 */
export const APOLOGY =
  "I'm sorry I knocked the coffee over; the table lied about being level and I trusted it.";

/** Validates the sentence the entry must satisfy (length, one sentence). */
export function validateApology(sentence: string): void {
  if (typeof sentence !== "string" || sentence.length === 0) {
    throw new Error("apology must be a non-empty string");
  }
  const trimmed = sentence.trim();
  if (trimmed.length > 200) {
    throw new Error(`apology too long: ${trimmed.length} characters (max 200)`);
  }
  if (/^\s+$/.test(trimmed)) {
    throw new Error("apology is only whitespace");
  }
  // one sentence: a single terminating punctuation mark at the very end
  const withoutTrailingWs = trimmed.replace(/\s+$/, "");
  if (/[.!?]{2,}/.test(withoutTrailingWs)) {
    throw new Error("apology contains more than one sentence");
  }
}
