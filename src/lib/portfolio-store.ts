import fs from "node:fs/promises";
import path from "node:path";
import type { PortfolioData } from "@/types/portfolio";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio-data.json");

export async function getPortfolioData(): Promise<PortfolioData> {
  const raw = await fs.readFile(PORTFOLIO_FILE, "utf-8");
  return JSON.parse(raw) as PortfolioData;
}
