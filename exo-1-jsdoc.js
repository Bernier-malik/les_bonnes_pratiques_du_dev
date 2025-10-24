const fs = require('fs/promises');

async function loadPlayers() {
  const data = await fs.readFile('./players.json', 'utf-8');
  return JSON.parse(data);
}

/**
 * calculate the win rate of player
 * @param {JSON} player player's data
 * @throws {Error} parm invalid
 * @returns {float} winrate porcentage
 * calculateWinRate(p)
 */
function calculateWinRate(player) {
  if (!player || typeof player.matches !== 'number' || typeof player.wins !== 'number') {
    throw new Error('Invalid player data');
  }
  return player.matches === 0 ? 0 : (player.wins / player.matches) * 100;
}

/**
 * calculate the average hour of player
 * @param {JSON} player player's data
 * @param {int} totalWeeks week played by player
 * @throws {Error} invalid number of weeks
 * @returns {int} hours played par week
 * calculateAverageHours(p, totalWeeks)
 */

function calculateAverageHours(player, totalWeeks) {
  if (typeof totalWeeks !== 'number' || totalWeeks <= 0) throw new Error('Invalid number of weeks');
  return player.hoursPlayed / totalWeeks;
}

/**
 * analyze player stats of player 
 * @param {int} totalWeeks total week played of player 
 * @returns {map} stats of player
 * analyzePlayerStats()
 */
async function analyzePlayerStats(totalWeeks = 12) {
  const players = await loadPlayers();

  return players.map(p => ({
    id: p.id,
    name: p.name,
    winRate: calculateWinRate(p),
    avgHours: calculateAverageHours(p, totalWeeks)
  }));
}

/**
 * find a the best player from all players 
 * @returns {player} a player's data
 * findTopPlayer()
 */
async function findTopPlayer() {
  const stats = await analyzePlayerStats();
  return stats.reduce((best, current) => current.winRate > best.winRate ? current : best);
}

/**
 * generate a global report of all player
 * @returns {data} player's stats
 * generateGlobalReport()
 */
async function generateGlobalReport() {
  const stats = await analyzePlayerStats();
  const totalWinRate = stats.reduce((sum, p) => sum + p.winRate, 0);
  const totalHours = stats.reduce((sum, p) => sum + p.avgHours, 0);
  const mostActive = stats.reduce((a, b) => (a.avgHours > b.avgHours ? a : b));

  return {
    averageWinRate: totalWinRate / stats.length,
    averageHours: totalHours / stats.length,
    mostActivePlayer: mostActive.name
  };
}

/**
 * save a report in report.json
 * @param {data} report one general report 
 * @returns {Boolean} say if is done
 * saveReport({ stats, topPlayer: top, global: report })
 */
async function saveReport(report) {
  const output = JSON.stringify(report, null, 2);
  await fs.writeFile('./report.json', output, 'utf-8');
  return true;
}

async function main() {
  const stats = await analyzePlayerStats(10);
  const top = await findTopPlayer();
  const report = await generateGlobalReport();
  await saveReport({ stats, topPlayer: top, global: report });

  console.log('📊 Rapport généré avec succès !');
  console.log(`🏆 Joueur du mois : ${top.name} (${top.winRate.toFixed(1)}% de victoires)`);
  console.log(`📈 Taux de victoire moyen : ${report.averageWinRate.toFixed(2)}%`);
  console.log(`🕹️ Joueur le plus actif : ${report.mostActivePlayer}`);
}

main();
