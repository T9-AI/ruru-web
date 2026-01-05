import fs from "fs";
import path from "path";

function dataPath(rel: string) {
  return path.join(process.cwd(), "src", "data", rel);
}

export function readJson<T>(rel: string, fallback: T): T {
  const p = dataPath(rel);
  try {
    if (!fs.existsSync(p)) return fallback;
    const raw = fs.readFileSync(p, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(rel: string, value: T) {
  const p = dataPath(rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(value, null, 2), "utf-8");
}

export function safeId(prefix: string = "") {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return `${prefix}${t}${r}`;
}
