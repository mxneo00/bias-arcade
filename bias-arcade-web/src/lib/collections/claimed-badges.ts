import "server-only";

// Firestore historically stored claimedBadges as a plain string[] of badge
// IDs, which carried no claim date. Docs written before the migration to a
// badgeId -> ISO date map need to fall back to something reasonable.
export function normalizeClaimedBadges(raw: unknown, fallbackDate: string): Record<string, string> {
    if (Array.isArray(raw)) {
        return Object.fromEntries(raw.map((id: string) => [id, fallbackDate]));
    }

    if (raw && typeof raw === "object") {
        return raw as Record<string, string>;
    }

    return {};
}
