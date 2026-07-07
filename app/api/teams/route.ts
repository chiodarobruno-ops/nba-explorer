import { NextRequest, NextResponse } from "next/server";
import { fetchFromBallDontLie } from "@/lib/balldontlie";
import { handleApiError } from "@/lib/apiError";
import type { ListResponse, Team } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const cursor = req.nextUrl.searchParams.get("cursor") ?? undefined;
    const data = await fetchFromBallDontLie<ListResponse<Team>>(
      "teams",
      "",
      { cursor, per_page: 100 },
      60 * 60 * 1000 // teams barely change; cache for an hour
    );
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}
