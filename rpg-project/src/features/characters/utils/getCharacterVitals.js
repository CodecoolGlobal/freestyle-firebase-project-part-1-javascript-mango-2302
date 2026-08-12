function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

export default function getCharacterVitals(character) {
  const maxHp = Math.max(1, Number(character.hp) || 1);
  const maxMana = Math.max(0, Number(character.mana) || 0);
  const currentHp = clamp(Number(character.currentHp ?? maxHp) || 0, 0, maxHp);
  const currentMana = clamp(
    Number(character.currentMana ?? maxMana) || 0,
    0,
    maxMana,
  );

  return {
    currentHp,
    currentMana,
    maxHp,
    maxMana,
    hpPercent: (currentHp / maxHp) * 100,
    manaPercent: maxMana > 0 ? (currentMana / maxMana) * 100 : 0,
  };
}
