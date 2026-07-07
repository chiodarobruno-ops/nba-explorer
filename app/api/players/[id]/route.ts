import { NextRequest, NextResponse } from "next/server";
import { fetchFromBallDontLie } from "@/lib/balldontlie";
import { handleApiError } from "@/lib/apiError";
import type { Player } from "@/lib/types";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = await fetchFromBallDontLie<{ data: Player }>("players", `/${params.id}`);
    return NextResponse.json(data);
  } catch (err) {
    return handleApiError(err);
  }
}
