/**
 * Shared content shapes.
 *
 * `Rich` is a short run of inline text: plain strings, links, and yellow spans (tone "sun").
 * Render it with <RichText> from components/ui/RichText.tsx, which applies the inline-link style
 * (navy 500, yellow on hover) and the yellow tone. Never underline, never add icons.
 */
export type InlineLink = { text: string; href: string; external?: boolean };
export type InlineTone = { text: string; tone: "sun" };
export type Inline = string | InlineLink | InlineTone;
export type Rich = readonly Inline[];

/** Text that changes after 10pm on 12 December (swap it with the .when-* phase classes). */
export type PhasedText = { during: string; after: string };
