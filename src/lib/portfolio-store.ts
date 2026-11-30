import fs from "node:fs/promises";
import path from "node:path";
import type { ContactMessage, PortfolioData } from "@/types/portfolio";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio-data.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

export async function getPortfolioData(): Promise<PortfolioData> {
  const raw = await fs.readFile(PORTFOLIO_FILE, "utf-8");
  return JSON.parse(raw) as PortfolioData;
}

export async function savePortfolioData(data: PortfolioData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(PORTFOLIO_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, "utf-8");
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return [];
  }
}

export async function addMessage(
  input: Omit<ContactMessage, "id" | "createdAt" | "read">
): Promise<ContactMessage> {
  const messages = await getMessages();
  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name,
    email: input.email,
    message: input.message,
    createdAt: new Date().toISOString(),
    read: false,
  };
  messages.unshift(newMessage);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf-8");
  return newMessage;
}

export async function updateMessages(messages: ContactMessage[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf-8");
}
