import { NextRequest, NextResponse } from "next/server";

const DPMM = 8;

// Parse ^PW and ^LL from ZPL to build the correct Labelary URL dimensions.
// Hardcoding 4x6 breaks when the label deviates even slightly from that size.
function parseDimensions(zpl: string): { w: number; h: number } {
  const pw = zpl.match(/\^PW(\d+)/i);
  const ll = zpl.match(/\^LL(\d+)/i);
  const dots2in = (d: number) => Math.round((d / DPMM / 25.4) * 10) / 10;
  return {
    w: pw ? dots2in(parseInt(pw[1])) : 4,
    h: ll ? dots2in(parseInt(ll[1])) : 6,
  };
}

export async function POST(req: NextRequest) {
  const { zpl } = await req.json();

  if (!zpl || typeof zpl !== "string") {
    return NextResponse.json({ error: "ZPL is required" }, { status: 400 });
  }

  const { w, h } = parseDimensions(zpl);

  // Labelary reads the raw POST body as ZPL — no form fields, no encoding.
  const labelaryRes = await fetch(
    `https://api.labelary.com/v1/printers/${DPMM}dpmm/labels/${w}x${h}/0/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "image/png",
      },
      body: zpl,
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
