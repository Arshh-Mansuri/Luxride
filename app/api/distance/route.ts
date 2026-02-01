import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const originLat = searchParams.get("originLat");
  const originLng = searchParams.get("originLng");
  const destLat = searchParams.get("destLat");
  const destLng = searchParams.get("destLng");

  if (!originLat || !originLng || !destLat || !destLng) {
    return NextResponse.json({ error: "Missing coordinates" }, { status: 400 });
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${originLat},${originLng}&destinations=${destLat},${destLng}&units=metric&key=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.rows?.[0]?.elements?.[0]?.status === "OK") {
      const distanceMeters = data.rows[0].elements[0].distance.value;
      const distanceKm = distanceMeters / 1000;
      return NextResponse.json({ distanceKm });
    }

    return NextResponse.json(
      { error: "Could not calculate distance" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json({ error: "API request failed" }, { status: 500 });
  }
}
