import { NextResponse } from "next/server";
import { RateLimitedError, UpstreamApiError } from "./balldontlie";

export function handleApiError(err: unknown) {
  if (err instanceof RateLimitedError) {
    return NextResponse.json(
      {
        error: "rate_limited",
        message:
          "We're hitting BallDontLie's free-tier limit (5 requests/minute). Please wait a moment and try again.",
      },
      { status: 429 }
    );
  }
  if (err instanceof UpstreamApiError) {
    return NextResponse.json({ error: "upstream_error", message: err.message }, { status: err.status });
  }
  const message = err instanceof Error ? err.message : "Unknown error";
  return NextResponse.json({ error: "server_error", message }, { status: 500 });
}
