import { NextRequest, NextResponse } from "next/server";
import { fetchFromBallDontLie } from "@/lib/balldontlie";
import { handleApiError } from "@/lib/apiError";
import type { Team } from "@/lib/types";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await fetchFromBallDontLie<{ data: Team }>(
      "teams",
      `/${params.id}`,
      undefined,
      60 * 60 * 1000
    );
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}
