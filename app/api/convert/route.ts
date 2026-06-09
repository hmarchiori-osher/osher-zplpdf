import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { zpl } = await req.json();

  if (!zpl || typeof zpl !== "string") {
    return NextResponse.json({ error: "ZPL is required" }, { status: 400 });
  }

  const body = new URLSearchParams({ data: zpl }).toString();

  const labelaryRes = await fetch(
    "https://api.labelary.com/v1/printers/8dpmm/labels/4x6/0/",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "image/png",
      },
      body,
    }
  );

  if (!labelaryRes.ok) {
    const text = await labelaryRes.text();
    return NextResponse.json(
      { error: `Labelary error: ${text}` },
      { status: labelaryRes.status }
    );
  }

  const buffer = await labelaryRes.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");

  return NextResponse.json({ image: `data:image/png;base64,${base64}` });
}
