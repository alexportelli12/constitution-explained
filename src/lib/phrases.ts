export interface Part {
  text: string;
  /** Which phrase this is, counted from 1; nothing for the words between. */
  pair?: number;
}

/** Cuts a text at the given phrases, which must appear in it in this order. */
export function linkPhrases(
  text: string,
  phrases: readonly string[],
): readonly Part[] {
  const parts: Part[] = [];
  let from = 0;
  for (const [i, phrase] of phrases.entries()) {
    const at = text.indexOf(phrase, from);
    // Reason: a silent miss would leave the reader with half a comparison.
    if (at < 0) throw new Error(`"${phrase}" is not in "${text}"`);
    if (at > from) parts.push({ text: text.slice(from, at) });
    parts.push({ text: phrase, pair: i + 1 });
    from = at + phrase.length;
  }
  if (from < text.length) parts.push({ text: text.slice(from) });
  return parts;
}
