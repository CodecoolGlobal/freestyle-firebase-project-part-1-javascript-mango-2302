export const mapPositions = {
  "goblin cave": { x: 19.4, y: 83.7 },
  "skeleton crypt": { x: 34.0, y: 81.4 },
  "spider nest": { x: 63.4, y: 64.1 },
  "orc camp": { x: 19.5, y: 46.3 },
  "forgotten mine": { x: 28.5, y: 38.5 },
  "ancient temple": { x: 45.1, y: 82.9 },
  "haunted forest": { x: 19.0, y: 67.5 },
  "ice cavern": { x: 49.6, y: 32.2 },
  "dragon peak": { x: 53.3, y: 46.9 },
  "demon fortress": { x: 76.9, y: 28.4 },
  "sunken ruins": { x: 74.2, y: 78.9 },
  "ashen battlefield": { x: 62.9, y: 42.1 },
  "crystal labyrinth": { x: 33.4, y: 57.3 },
  "blighted marsh": { x: 46.0, y: 50.4 },
  "stormwatch citadel": { x: 85.8, y: 50.4 },
  "shadow realm": { x: 18.5, y: 28.9 },
  "celestial observatory": { x: 40.7, y: 16.8 },
  "abyssal prison": { x: 58.1, y: 95.2 },
  "titan's grave": { x: 69.3, y: 34.0 },
  "throne of eternity": { x: 62.7, y: 15.9 },
};

export function getMapPosition(dungeonName = "") {
  return mapPositions[dungeonName.trim().toLowerCase()] ?? null;
}
