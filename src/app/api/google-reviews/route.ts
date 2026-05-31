import { NextResponse } from "next/server";
import { fetchGooglePlaceData } from "@/lib/google-place";

export const revalidate = 86400; // Revalidate daily

export async function GET() {
  const data = await fetchGooglePlaceData();

  if (!data) {
    return NextResponse.json(
      { error: "Google Place data unavailable", data: null },
      { status: 200 }
    );
  }

  return NextResponse.json({ data });
}
