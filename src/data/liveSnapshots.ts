/** Small React-free snapshot loader shared by the bootstrap and the live-data provider. */
const cache = new Map<string, Promise<unknown>>();

export function loadJsonCached<T>(file: string): Promise<T | null> {
  let request = cache.get(file);
  if (!request) {
    request = fetch(`${import.meta.env.BASE_URL}data/${file}`, {
      cache: "default",
      signal: AbortSignal.timeout(10_000),
    })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null);
    cache.set(file, request);
  }
  return request as Promise<T | null>;
}
