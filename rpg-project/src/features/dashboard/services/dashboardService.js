export function calculateDashboardStatistics(characters = [], quests = []) {
  const completedQuests = quests.filter((quest) => quest.completed).length;
  const totalGold = characters.reduce((sum, character) => sum + (character.gold ?? 0), 0);

  return {
    characterCount: characters.length,
    completedQuests,
    totalGold,
  };
}
