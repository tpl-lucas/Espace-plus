import { NextResponse } from "next/server";

const EXOPLANET_URL =
  "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?" +
  "query=select+pl_name,disc_year+from+pscomppars+where+disc_year>=2020&format=json";

export async function GET() {
  try {
    const res = await fetch(EXOPLANET_URL);
    if (!res.ok) {
      return NextResponse.json([], { status: 200 });
    }

    const data = await res.json();

    // ✅ ON GARANTIT UN TABLEAU
    if (!Array.isArray(data)) {
      return NextResponse.json([], { status: 200 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}
