import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { getPortfolioData, savePortfolioData } from "@/lib/portfolio-store";
import type { PortfolioData } from "@/types/portfolio";

export async function GET() {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getPortfolioData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as PortfolioData;
    if (!body || !body.profile || !Array.isArray(body.services) || !Array.isArray(body.projects) || !Array.isArray(body.experiences)) {
      return NextResponse.json({ error: "Invalid portfolio payload" }, { status: 400 });
    }
    await savePortfolioData(body);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save portfolio data" }, { status: 500 });
  }
}
