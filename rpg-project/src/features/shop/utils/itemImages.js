import abyssalBlade from "../../../assets/items/abyssal-blade.png";
import bootsOfSwiftness from "../../../assets/items/boots-of-swiftness.png";
import celestialStaff from "../../../assets/items/celestial-staff.png";
import cloakOfShadows from "../../../assets/items/cloak-of-shadows.png";
import crownOfEternity from "../../../assets/items/crown-of-eternity.png";
import crystalWand from "../../../assets/items/crystal-wand.png";
import dragonboneBow from "../../../assets/items/dragonbone-bow.png";
import elixirOfFortitude from "../../../assets/items/elixir-of-fortitude.png";
import elixirOfStrength from "../../../assets/items/elixir-of-strength.png";
import goldenRing from "../../../assets/items/golden-ring.png";
import greaterHealingPotion from "../../../assets/items/greater-healing-potion.png";
import greaterManaPotion from "../../../assets/items/greater-mana-potion.png";
import guardianPlate from "../../../assets/items/guardian-plate.png";
import healingPotion from "../../../assets/items/healing-potion.png";
import hunterBow from "../../../assets/items/hunter-bow.png";
import ironHelmet from "../../../assets/items/iron-helmet.png";
import ironSword from "../../../assets/items/iron-sword.png";
import leatherArmor from "../../../assets/items/leather-armor.png";
import magicStaff from "../../../assets/items/magic-staff.png";
import manaPotion from "../../../assets/items/mana-potion.png";
import mithrilArmor from "../../../assets/items/mithril-armor.png";
import phoenixAmulet from "../../../assets/items/phoenix-amulet.png";
import prismaticShield from "../../../assets/items/prismatic-shield.png";
import ringOfInsight from "../../../assets/items/ring-of-insight.png";
import runedGreatsword from "../../../assets/items/runed-greatsword.png";
import shadowDagger from "../../../assets/items/shadow-dagger.png";
import steelShield from "../../../assets/items/steel-shield.png";
import stormHammer from "../../../assets/items/storm-hammer.png";
import titanBelt from "../../../assets/items/titan-belt.png";
import tomeOfForgottenMagic from "../../../assets/items/tome-of-forgotten-magic.png";

const itemImages = {
  1: ironSword,
  2: steelShield,
  3: hunterBow,
  4: magicStaff,
  5: leatherArmor,
  6: ironHelmet,
  7: healingPotion,
  8: manaPotion,
  9: goldenRing,
  10: crystalWand,
  11: shadowDagger,
  12: runedGreatsword,
  13: dragonboneBow,
  14: celestialStaff,
  15: mithrilArmor,
  16: guardianPlate,
  17: cloakOfShadows,
  18: phoenixAmulet,
  19: ringOfInsight,
  20: titanBelt,
  21: greaterHealingPotion,
  22: greaterManaPotion,
  23: elixirOfStrength,
  24: elixirOfFortitude,
  25: stormHammer,
  26: abyssalBlade,
  27: crownOfEternity,
  28: prismaticShield,
  29: bootsOfSwiftness,
  30: tomeOfForgottenMagic,
};

export default function getItemImage(itemId) {
  return itemImages[Number(itemId)] ?? null;
}
