import { redisConnection } from "../queue/redis";

export async function getCachedJson<T>(key: string): Promise<T | null> {
  const raw = await redisConnection.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch (err) {
    return null;
  }
}

export async function setCachedJson(
  key: string,
  value: unknown,
  ttlSeconds: number,
) {
  await redisConnection.set(key, JSON.stringify(value), "EX", ttlSeconds);
}

export async function deleteCachedKey(key: string) {
  await redisConnection.del(key);
}

export async function deleteCacheByPattern(pattern: string) {
  let cursor = "0";
  do {
    const [newCursor, keys] = await redisConnection.scan(
      cursor,
      "MATCH",
      pattern,
      "COUNT",
      100,
    );
    cursor = newCursor;
    if (keys.length > 0) {
      await redisConnection.del(...keys);
    }
  } while (cursor !== "0");
}
