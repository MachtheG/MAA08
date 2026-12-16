/**
 * Constituency notes are stored as "Priorities: … Contact: Name — email".
 * The site shows only the local focus; the contact details are unconfirmed
 * (CONFIRM) and are never rendered. Works for every locale.
 */
export function localFocus(note: string): string {
  const withoutContact = note.split(/\s*(?:Contact|Mawasiliano|Xidhiidhka|Xiriir)\s*:/)[0];
  const focus = withoutContact.replace(/^\s*(?:Priorities|Vipaumbele|Asha guud|Mudnaanta)\s*:\s*/i, "").trim();
  const trimmed = focus.replace(/\.$/, "");
  return trimmed.charAt(0).toLocaleUpperCase() + trimmed.slice(1);
}
