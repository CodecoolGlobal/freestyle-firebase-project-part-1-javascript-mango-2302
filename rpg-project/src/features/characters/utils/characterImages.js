import arthas from "@/assets/characters/arthas.png";
import jaina from "@/assets/characters/jaina.png";
import vaelen from "@/assets/characters/vaelen.png";
import borin from "@/assets/characters/borin.png";
import tharok from "@/assets/characters/tharok.png";
import morgath from "@/assets/characters/morgath.png";
import elyndra from "@/assets/characters/elyndra.png";
import kael from "@/assets/characters/kael.png";
import draven from "@/assets/characters/draven.png";
import seraphina from "@/assets/characters/seraphina.png";
import malakar from "@/assets/characters/malakar.png";
import rylen from "@/assets/characters/rylen.png";
import ashara from "@/assets/characters/ashara.png";
import zorin from "@/assets/characters/zorin.png";
import oriana from "@/assets/characters/oriana.png";
import grimnar from "@/assets/characters/grimnar.png";
import bardric from "@/assets/characters/bardric.png";
import lyrien from "@/assets/characters/lyrien.png";
import fenris from "@/assets/characters/fenris.png";
import velmora from "@/assets/characters/velmora.png";

export const characterImages = {
  1: arthas, // Arthas - Paladin
  2: jaina, // Lyra - Mage
  3: kael, // Kael - Rogue
  4: borin, // Thorin - Warrior
  5: elyndra, // Selene - Priest
  6: fenris, // Fenrir - Hunter
  7: morgath, // Morgana - Necromancer
  8: tharok, // Bjorn - Berserker
  9: ashara, // Aeris - Druid
  10: zorin, // Liam - Monk
  11: velmora, // Elowen - Ranger
  12: draven, // Darius - Death Knight
  13: lyrien, // Nerys - Sorcerer
  14: grimnar, // Garruk - Guardian
  15: bardric, // Isolde - Bard
  16: vaelen, // Riven - Assassin
  17: malakar, // Eldric - Warlock
  18: seraphina, // Freya - Valkyrie
  19: oriana, // Thrall - Shaman
  20: rylen, // Seraphine - Cleric
};

export function getCharacterImage(characterId) {
  return characterImages[Number(characterId)];
}
