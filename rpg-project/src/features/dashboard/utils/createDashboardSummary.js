export function createDashboardSummary({ characters, quests, dungeons }) {
  const totalGold = characters.reduce(
    (sum, character) => sum + Number(character.gold ?? 0),
    0,
  );

  const totalLevels = characters.reduce(
    (sum, character) => sum + Number(character.level ?? 0),
    0,
  );

  const averageLevel =
    characters.length > 0 ? totalLevels / characters.length : 0;

  const completedQuests = quests.filter((quest) => quest.completed).length;

  const availableDungeons = dungeons.filter((dungeon) => {
    const requiredLevel = Number(dungeon.requiredLevel ?? 0);
    return requiredLevel <= averageLevel;
  }).length;

  const highestLevelCharacter = characters.reduce(
    (highestCharacter, currentCharacter) => {
      if (!highestCharacter) {
        return currentCharacter;
      }

      return Number(currentCharacter.level ?? 0) >
        Number(highestCharacter.level ?? 0)
        ? currentCharacter
        : highestCharacter;
    },
    null,
  );

  return {
    totalGold,
    averageLevel,
    completedQuests,
    totalQuests: quests.length,
    availableDungeons,
    totalDungeons: dungeons.length,
    highestLevelCharacter,
  };
}
