export function calculateEventResult(character, event) {
  const eventHp = event.effect.hp;
  const changedHp = character.currentHp + eventHp;
  const newCurrentHp = Math.min(character.hp, Math.max(0, changedHp));

  const changedMana = character.currentMana + event.effect.mana;
  const newCurrentMana = Math.min(character.mana, Math.max(0, changedMana));

  const changedGold = character.gold + event.effect.gold;
  const newCurrentGold = Math.max(0, changedGold);

  let newXp = Math.max(0, character.xp + event.effect.xp);
  let newLevel = character.level;
  let newXpToNextLevel = newLevel * 100;

  while (newXp >= newXpToNextLevel) {
    newXp -= newXpToNextLevel;
    newLevel += 1;
    newXpToNextLevel = newLevel * 100;
  }

  return {
    currentHp: newCurrentHp,
    currentMana: newCurrentMana,
    gold: newCurrentGold,
    xp: newXp,
    level: newLevel,
    xpToNextLevel: newXpToNextLevel,
  };
}
