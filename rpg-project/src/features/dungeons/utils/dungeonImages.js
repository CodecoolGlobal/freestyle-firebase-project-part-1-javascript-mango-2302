import ancientTempleImage from "../../../assets/dungeons/ancient-temple.png";
import demonFortressImage from "../../../assets/dungeons/demon-fortress.png";
import dragonPeakImage from "../../../assets/dungeons/dragon-peak.png";
import forgottenMineImage from "../../../assets/dungeons/forgotten-mine.png";
import goblinCaveImage from "../../../assets/dungeons/goblin-cave.png";
import hauntedForestImage from "../../../assets/dungeons/haunted-forest.png";
import iceCavernImage from "../../../assets/dungeons/ice-cavern.png";
import orcCampImage from "../../../assets/dungeons/orc-camp.png";
import skeletonCryptImage from "../../../assets/dungeons/skeleton-crypt.png";
import spiderNestImage from "../../../assets/dungeons/spider-nest.png";

const dungeonImages = {
  "ancient temple": ancientTempleImage,
  "demon fortress": demonFortressImage,
  "dragon peak": dragonPeakImage,
  "forgotten mine": forgottenMineImage,
  "goblin cave": goblinCaveImage,
  "haunted forest": hauntedForestImage,
  "ice cavern": iceCavernImage,
  "orc camp": orcCampImage,
  "skeleton crypt": skeletonCryptImage,
  "spider nest": spiderNestImage,
};

export function getDungeonImage(dungeonName = "") {
  return dungeonImages[dungeonName.trim().toLowerCase()] ?? null;
}
