// Coaches hidden from every public surface (coaches page, profiles, search,
// support chat, coach matching). Their roster entries and Firebase accounts
// are kept; they are just not shown. Matches both the roster id used in
// /coaches/:id URLs and the Firebase UID used as the coach_profiles doc id.
const HIDDEN_COACHES: ReadonlyArray<{ id: string; userId: string }> = [
  { id: '6', userId: 'UDqp6R2PGkUUBwvyEfIbwMGudpk1' }, // Chris Hyndman
  { id: '8', userId: 'RwrKoCiodmdNn6afwjv9Xl69sBn1' }, // Nick Rocha
];

const HIDDEN_KEYS: ReadonlySet<string> = new Set(
  HIDDEN_COACHES.flatMap(c => [c.id, c.userId]),
);

export function isHiddenCoach(idOrUserId: string | null | undefined): boolean {
  return !!idOrUserId && HIDDEN_KEYS.has(idOrUserId);
}
