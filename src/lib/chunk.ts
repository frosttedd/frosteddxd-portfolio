export const CHUNK_SIZE = 16;
export const WORLD_LIMIT = 30_000_000;

export interface ChunkInfo {
  chunkX: number;
  chunkZ: number;
  /** Position of the block inside its chunk, 0–15. */
  localX: number;
  localZ: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const INTEGER = /^[-−]?\d+$/;

/** Parses a user-entered whole number. Returns an error message instead of throwing. */
export function parseCoordinate(raw: string): { value: number } | { error: string } {
  const text = raw.trim();
  if (text === "") return { error: "Enter a whole number." };
  if (!INTEGER.test(text)) return { error: "Use whole numbers only, like -37 or 142." };
  const value = Number(text.replace("−", "-"));
  if (Math.abs(value) > WORLD_LIMIT) {
    return { error: `Stay within ±${WORLD_LIMIT.toLocaleString("en-US")}.` };
  }
  return { value };
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

export function chunkFor(x: number, z: number): ChunkInfo {
  const chunkX = Math.floor(x / CHUNK_SIZE);
  const chunkZ = Math.floor(z / CHUNK_SIZE);
  return {
    chunkX,
    chunkZ,
    localX: mod(x, CHUNK_SIZE),
    localZ: mod(z, CHUNK_SIZE),
    minX: chunkX * CHUNK_SIZE,
    maxX: chunkX * CHUNK_SIZE + CHUNK_SIZE - 1,
    minZ: chunkZ * CHUNK_SIZE,
    maxZ: chunkZ * CHUNK_SIZE + CHUNK_SIZE - 1,
  };
}

/** Formats with a true minus sign for display. */
export function signed(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}
