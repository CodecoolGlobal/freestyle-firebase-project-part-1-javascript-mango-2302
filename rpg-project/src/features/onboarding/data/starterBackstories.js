const starterBackstories = {
  arthas:
    "The last oathbound paladin of a fallen kingdom. Arthas carries a sun-forged blade that burns brighter whenever darkness draws near.",

  lyra: "Lyra survived the Shattering by mastering forbidden frost magic. Ancient spirits now whisper secrets through every spell she casts.",

  kael: "Betrayed by the royal court, Kael became a silent blade in the darkness. No lock, secret or enemy can remain hidden forever.",

  thorin:
    "Thorin is the final survivor of an army swallowed by the Ashen Wastes. Every scar carries the memory of a battle still unfinished.",

  selene:
    "Selene hears the voices of forgotten gods in her dreams. Her sacred light can heal loyal allies or burn corrupted souls to ash.",

  fenrir:
    "Raised among wolves beyond the northern border, Fenrir hunts creatures others fear to name. No prey has ever escaped the hunter twice.",

  morgana:
    "Morgana returned from death carrying knowledge stolen from the grave. Fallen enemies may rise again to serve beneath her dark banner.",

  bjorn:
    "Bjorn was chained beneath a tyrant’s arena for ten brutal years. Now every battle brings freedom, while every enemy feeds his fury.",

  aeris:
    "Aeris protects the last living grove in a dying world. Nature answers her call with ancient roots, savage fangs and merciless storms.",

  liam: "Liam trained in a monastery erased from history. Through perfect discipline, body and spirit become weapons that no armour can withstand.",

  elowen:
    "Elowen patrols cursed forests where sunlight never touches the ground. Her arrows always find those who awaken the creatures sleeping below.",

  darius:
    "Darius awoke beneath a battlefield with no heartbeat and no mercy. The fallen knight now hunts the necromancer who condemned him to undeath.",

  nerys:
    "Born during a crimson eclipse, Nerys carries uncontrollable arcane power. Reality itself fractures whenever emotion overwhelms restraint.",

  garruk:
    "Garruk has guarded the Obsidian Gate for longer than kingdoms remember. Behind his shield stands a protector who never abandons an ally.",

  isolde:
    "Isolde knows songs erased from mortal memory. Each forbidden melody can inspire impossible courage or awaken horrors buried beneath the realm.",

  riven:
    "Riven moves between shadows without leaving a trace. The assassin accepts only contracts against monsters who hide behind the faces of heroes.",

  eldric:
    "Eldric bargained with an ancient presence beyond the stars. Terrible power answers every command, but the unpaid price grows with each victory.",

  freya:
    "Freya descended from storm-shrouded halls where fallen warriors feast. Her spear decides who earns eternal glory and who vanishes without a name.",

  thrall:
    "Thrall speaks with spirits trapped between worlds. Thunder, flame and ancestral guardians answer whenever the balance of the realm is threatened.",

  seraphine:
    "Seraphine carries the final ember of a dying divine flame. Where all hope has vanished, her sacred light may become the realm’s last salvation.",
};

export function getStarterBackstory(character) {
  const characterName = character.name?.trim().toLowerCase();

  return (
    starterBackstories[characterName] ??
    `${character.name} stands ready to forge a new legend in the Shattered Realm.`
  );
}
