import ancientTempleImage from "../../../assets/dungeons/ancient-temple.png";
import abyssalPrisonImage from "../../../assets/dungeons/abyssal-prison.png";
import ashenBattlefieldImage from "../../../assets/dungeons/ashen-battlefield.png";
import blightedMarshImage from "../../../assets/dungeons/blighted-marsh.png";
import celestialObservatoryImage from "../../../assets/dungeons/celestial-observatory.png";
import crystalLabyrinthImage from "../../../assets/dungeons/crystal-labyrinth.png";
import demonFortressImage from "../../../assets/dungeons/demon-fortress.png";
import dragonPeakImage from "../../../assets/dungeons/dragon-peak.png";
import forgottenMineImage from "../../../assets/dungeons/forgotten-mine.png";
import goblinCaveImage from "../../../assets/dungeons/goblin-cave.png";
import hauntedForestImage from "../../../assets/dungeons/haunted-forest.png";
import iceCavernImage from "../../../assets/dungeons/ice-cavern.png";
import orcCampImage from "../../../assets/dungeons/orc-camp.png";
import shadowRealmImage from "../../../assets/dungeons/shadow-realm.png";
import skeletonCryptImage from "../../../assets/dungeons/skeleton-crypt.png";
import spiderNestImage from "../../../assets/dungeons/spider-nest.png";
import stormwatchCitadelImage from "../../../assets/dungeons/stormwatch-citadel.png";
import sunkenRuinsImage from "../../../assets/dungeons/sunken-ruins.png";
import throneOfEternityImage from "../../../assets/dungeons/throne-of-eternity.png";
import titansGraveImage from "../../../assets/dungeons/titans-grave.png";

const dungeonImages = {
  "abyssal prison": abyssalPrisonImage,
  "ancient temple": ancientTempleImage,
  "ashen battlefield": ashenBattlefieldImage,
  "blighted marsh": blightedMarshImage,
  "celestial observatory": celestialObservatoryImage,
  "crystal labyrinth": crystalLabyrinthImage,
  "demon fortress": demonFortressImage,
  "dragon peak": dragonPeakImage,
  "forgotten mine": forgottenMineImage,
  "goblin cave": goblinCaveImage,
  "haunted forest": hauntedForestImage,
  "ice cavern": iceCavernImage,
  "orc camp": orcCampImage,
  "shadow realm": shadowRealmImage,
  "skeleton crypt": skeletonCryptImage,
  "spider nest": spiderNestImage,
  "stormwatch citadel": stormwatchCitadelImage,
  "sunken ruins": sunkenRuinsImage,
  "throne of eternity": throneOfEternityImage,
  "titan's grave": titansGraveImage,
};

export function getDungeonImage(dungeonName = "") {
  return dungeonImages[dungeonName.trim().toLowerCase()] ?? null;
}
