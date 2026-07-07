import { NextRequest, NextResponse } from "next/server";
import { fetchFromBallDontLie } from "@/lib/balldontlie";
import { handleApiError } from "@/lib/apiError";
import type { ListResponse, Game } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const cursor = req.nextUrl.searchParams.get("cursor") ?? undefined;
    const date = req.nextUrl.searchParams.get("date") ?? undefined;
    const teamId = req.nextUrl.searchParams.get("team_id") ?? undefined;

    const data = await fetchFromBallDontLie<ListResponse<Game>>("games", "", {
      cursor,
      per_page: 25,
      dates: date ? JSON.stringify([date]) : undefined,
      "team_ids[]": teamId,
    });
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}
