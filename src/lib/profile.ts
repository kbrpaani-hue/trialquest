import type { AvatarId } from '../types';

export const AVATAR_IDS: AvatarId[] = ['clipboard', 'flask', 'pulse', 'pill', 'dna', 'shield', 'cap', 'target'];

export const AVATAR_LABELS: Record<AvatarId, string> = {
  clipboard: 'Clipboard',
  flask: 'Lab flask',
  pulse: 'Heartbeat',
  pill: 'Capsule',
  dna: 'DNA helix',
  shield: 'Shield',
  cap: 'Scholar',
  target: 'Target',
};

export const DEFAULT_AVATAR: AvatarId = 'clipboard';
export const MAX_NAME_LENGTH = 40;

/** Collapse whitespace, drop control characters and cap the length. Returns '' for non-strings. */
export function sanitizeName(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  let out = '';
  for (const ch of raw) {
    const code = ch.codePointAt(0) ?? 0;
    out += code < 32 || code === 127 ? ' ' : ch;
  }
  return out
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LENGTH);
}

export function sanitizeAvatar(raw: unknown): AvatarId {
  return typeof raw === 'string' && (AVATAR_IDS as string[]).includes(raw) ? (raw as AvatarId) : DEFAULT_AVATAR;
}
