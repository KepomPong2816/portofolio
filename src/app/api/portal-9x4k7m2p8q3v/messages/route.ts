import { NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { getMessages, updateMessages } from "@/lib/portfolio-store";

export async function GET() {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const messages = await getMessages();
  return NextResponse.json(messages);
}

export async function PATCH(request: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await request.json()) as { id?: string; read?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "Missing message id" }, { status: 400 });
    }
    const messages = await getMessages();
    const updated = messages.map((m) =>
      m.id === body.id ? { ...m, read: body.read ?? true } : m
    );
    await updateMessages(updated);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isCmsAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing message id" }, { status: 400 });
    }
    const messages = await getMessages();
    const filtered = messages.filter((m) => m.id !== id);
    await updateMessages(filtered);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
