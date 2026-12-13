import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PUT /api/accounts/order — body { ids: string[] }: the accounts in their new
// order. Each listed account gets its position; unlisted ones keep theirs.
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const ids = body?.ids;
    if (!Array.isArray(ids) || !ids.every((id) => typeof id === "string")) {
      return NextResponse.json({ error: "ids must be a list of account ids" }, { status: 400 });
    }
    await prisma.$transaction(
      ids.map((id: string, i: number) =>
        prisma.account.updateMany({ where: { id }, data: { sortOrder: i } })
      )
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[accounts order PUT]", err);
    return NextResponse.json({ error: "Failed to save order" }, { status: 500 });
  }
}
