import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/server/auth";
import { adminDb } from "@/server/firebase-admin";
import { evaluateCollection } from "@/lib/collections/evaluate";
import { normalizeClaimedBadges } from "@/lib/collections/claimed-badges";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const collectionDocRef = adminDb.collection("users").doc(session.user.id);
        const collectionSnap = await collectionDocRef.get();

        if (!collectionSnap.exists) {
            return NextResponse.json({
                stats: {
                    totalGamesPlayed: 0,
                    averageScore: 0,
                    highestScore: 0,
                    currentStreak: 0,
                    longestStreak: 0,
                    gameHistory: [],
                },
                collectionItems: [],
                claimedBadges: [],
            });
        }

        const data = collectionSnap.data();
        const stats = data?.stats ?? {
            totalGamesPlayed: 0,
            averageScore: 0,
            highestScore: 0,
            currentStreak: 0,
            longestStreak: 0,
            gameHistory: [],
        };
        const claimedBadges = normalizeClaimedBadges(data?.claimedBadges, data?.updatedAt ?? new Date(0).toISOString());
        const evaluatedCollection = evaluateCollection(stats, claimedBadges);

        return NextResponse.json({
            stats,
            collectionItems: evaluatedCollection,
            claimedBadges: Object.keys(claimedBadges),
        });
    } catch (error) {
        console.error("Error fetching collection data:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { badgeId } = await request.json();

        const collectionDocRef = adminDb.collection("users").doc(session.user.id);
        const collectionSnap = await collectionDocRef.get();

        if (!collectionSnap.exists) {
            return NextResponse.json({ error: "Collection not found" }, { status: 404 });
        }

        const data = collectionSnap.data();
        const claimedBadges = normalizeClaimedBadges(data?.claimedBadges, data?.updatedAt ?? new Date(0).toISOString());

        if (Object.prototype.hasOwnProperty.call(claimedBadges, badgeId)) {
            return NextResponse.json({ error: "Badge already claimed" }, { status: 400 });
        }

        const dateClaimed = new Date().toISOString();
        claimedBadges[badgeId] = dateClaimed;

        await collectionDocRef.update({
            claimedBadges,
            updatedAt: dateClaimed
        });

        return NextResponse.json({ message: "Badge claimed successfully", dateClaimed });
    } catch (error) {
        console.error("Error claiming badge:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}