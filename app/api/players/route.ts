import { NextRequest, NextResponse } from "next/server";
import { fetchFromBallDontLie } from "@/lib/balldontlie";
import { handleApiError } from "@/lib/apiError";
import type { ListResponse, Player } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const cursor = req.nextUrl.searchParams.get("cursor") ?? undefined;
    const search = req.nextUrl.searchParams.get("search") ?? undefined;
    const teamId = req.nextUrl.searchParams.get("team_id") ?? undefined;

    const data = await fetchFromBallDontLie<ListResponse<Player>>("players", "", {
      cursor,
      per_page: 25,
      search,
      "team_ids[]": teamId,
    });
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}
