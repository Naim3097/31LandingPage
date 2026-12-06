/**
 * The localStorage key of "remember on this device" (device.ts). Its own module, with no React
 * import, so the server can read it too: the inline head script (lib/time.ts) checks this key
 * before the first paint to set html[data-rsvp] and html[data-guess].
 */
export const DEVICE_STORAGE_KEY = "31launch.submissions.v1";
