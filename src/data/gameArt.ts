export type GameArt = {
  header?: string;
};

export function steamHeader(appId: number) {
  return `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;
}
