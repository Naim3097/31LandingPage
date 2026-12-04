import { space } from "./assets";

/**
 * Space (#space): the photo essay. The mode (real / standIn / noPhoto) and the slots
 * come from assets.ts (`space`). No captions in standIn or noPhoto mode.
 */
export const spaceSection = {
  title: { text: "Stay for a few rounds." },
  body: "Level 1, Menara 8trium, Bandar Sri Damansara. Tables to play at, and a café to sit in.",
  /** standIn and real modes only */
  cafeLine: "Something to drink between games.",
  mode: space.mode,
  slots: space.slots,
  apertureNoPhoto: space.apertureNoPhoto,
} as const;
