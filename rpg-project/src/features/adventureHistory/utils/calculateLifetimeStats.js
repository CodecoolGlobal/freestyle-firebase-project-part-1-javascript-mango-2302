export function calculateLifetimeStats(adventures = []) {
  const totals = adventures.reduce(
    (stats, adventure) => {
      const isVictory = adventure.result === "victory";
      const isDefeat = adventure.result === "defeat";

      return {
        totalAdventures: stats.totalAdventures + 1,
        victories: stats.victories + (isVictory ? 1 : 0),
        defeats: stats.defeats + (isDefeat ? 1 : 0),
        goldEarned: stats.goldEarned + Number(adventure.goldEarned ?? 0),
        xpEarned: stats.xpEarned + Number(adventure.xpEarned ?? 0),
        damageDealt: stats.damageDealt + Number(adventure.damageDealt ?? 0),
        damageTaken: stats.damageTaken + Number(adventure.damageTaken ?? 0),
        enemiesDefeated:
          stats.enemiesDefeated + Number(adventure.enemiesDefeated ?? 0),
        totalMinutes:
          stats.totalMinutes + Number(adventure.durationMinutes ?? 0),
      };
    },
    {
      totalAdventures: 0,
      victories: 0,
      defeats: 0,
      goldEarned: 0,
      xpEarned: 0,
      damageDealt: 0,
      damageTaken: 0,
      enemiesDefeated: 0,
      totalMinutes: 0,
    },
  );

  const winRate =
    totals.totalAdventures > 0
      ? Math.round((totals.victories / totals.totalAdventures) * 100)
      : 0;

  return {
    ...totals,
    winRate,
  };
}
