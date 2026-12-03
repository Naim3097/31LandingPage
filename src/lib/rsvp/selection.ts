/** Lets activity cards pre-tick an activity in the RSVP form and scroll to it. */
export const SELECT_ACTIVITY_EVENT = "31cc:select-activity";

export type SelectActivityDetail = { id: string };

export function requestActivitySelection(id: string) {
  window.dispatchEvent(new CustomEvent<SelectActivityDetail>(SELECT_ACTIVITY_EVENT, { detail: { id } }));
}
