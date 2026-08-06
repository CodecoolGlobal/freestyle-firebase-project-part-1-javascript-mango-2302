export function createDashboardSummary({ characters, quests }) {
  const totalGold = characters.reduce(
    (sum, character) => sum + character.gold,
    0,
  );

  const totalLevels = characters.reduce(
    (sum, character) => sum + character.level,
    0,
  );

  const averageLevel =
    characters.length > 0 ? totalLevels / characters.length : 0;

  const completedQuests = quests.filter((quest) => quest.completed).length;

  const highestLevelCharacter = characters.reduce(
    (highestCharacter, currentCharacter) => {
      if (!highestCharacter) {
        return currentCharacter;
      }

      return currentCharacter.level > highestCharacter.level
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
    highestLevelCharacter,
  };
}
