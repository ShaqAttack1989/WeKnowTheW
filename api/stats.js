const LEAGUE_ID = 4516;
const V1_ROOT = 'https://www.thesportsdb.com/api/v1/json';
const V2_ROOT = 'https://www.thesportsdb.com/api/v2/json';
const FREE_KEY = '123';
const {
  getWnbaScoreboard,
  getWnbaLiveScoreboard,
  getWnbaStandings,
  scoreboardToSportsDbShape
} = require('../lib/wehoop-espn');
const { getOfficialStandings } = require('../lib/wnba-official-stats');

const REGULAR_SEASON_WINDOWS = {
  2026: { start: '2026-05-08', end: '2026-09-24' },
  2027: { start: '2027-05-07', end: '2027-09-16' }
};
const REGULAR_SEASON_GAME_COUNTS = { 2026: 44, 2027: 50 };
const REGULAR_SEASON_EVENT_COUNTS = { 2026: 330, 2027: 375 };
const OFFICIAL_SCHEDULE_URL = 'https://cdn.wnba.com/static/json/staticData/scheduleLeagueV2_10.json';
const LEAGUE_TIME_ZONE = 'America/New_York';
const PLAYOFF_BERTHS = 8;
const SPECIAL_EVENT_EXCLUSIONS = {
  2026: [{ date: '2026-06-30', teams: ['Las Vegas Aces', 'New York Liberty'] }],
  2027: [{ date: '2027-06-29' }]
};

const CONFERENCES_BY_SEASON = {
  2026: {
    eastern: ['Atlanta Dream', 'Chicago Sky', 'Connecticut Sun', 'Indiana Fever', 'New York Liberty', 'Toronto Tempo', 'Washington Mystics'],
    western: ['Dallas Wings', 'Golden State Valkyries', 'Las Vegas Aces', 'Los Angeles Sparks', 'Minnesota Lynx', 'Phoenix Mercury', 'Portland Fire', 'Seattle Storm']
  },
  2027: {
    eastern: ['Atlanta Dream', 'Chicago Sky', 'Houston Comets', 'Indiana Fever', 'New York Liberty', 'Toronto Tempo', 'Washington Mystics'],
    western: ['Dallas Wings', 'Golden State Valkyries', 'Las Vegas Aces', 'Los Angeles Sparks', 'Minnesota Lynx', 'Phoenix Mercury', 'Portland Fire', 'Seattle Storm']
  }
};

function normalizedName(value = '') {
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
}
function conferenceForTeam(name, season = 2026) {
  const groups = CONFERENCES_BY_SEASON[season] || CONFERENCES_BY_SEASON[2026];
  if (groups.eastern.some(team => normalizedName(team) === normalizedName(name))) return 'Eastern';
  if (groups.western.some(team => normalizedName(team) === normalizedName(name))) return 'Western';
  return 'Unknown';
}
function seasonTeamNames(season = 2026) {
  const groups = CONFERENCES_BY_SEASON[season] || CONFERENCES_BY_SEASON[2026];
  return [...groups.eastern, ...groups.western];
}
function standingsBelongToSeason(records = [], season = 2026) {
  if (season < 2027) return true;
  const actual = new Set(records.map(record => normalizedName(record.team?.full_name)).filter(Boolean));
  return seasonTeamNames(season).every(name => actual.has(normalizedName(name)));
}
function hasPlayedStandings(records = []) {
  return records.some(record => Number(record.wins || 0) + Number(record.losses || 0) > 0);
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { Accept: 'application/json', ...(options.headers || {}) }
  });
  const text = await response.text();
  let body = {};
  try { body = text ? JSON.parse(text) : {}; } catch { body = { raw: text }; }
  if (!response.ok) {
    const message = body?.message || body?.Message || body?.error || `TheSportsDB returned ${response.status}`;
    const error = new Error(String(message));
    error.status = response.status;
    throw error;
  }
  return body;
}

async function getSeasonSchedule(season, productionKey) {
  if (productionKey) {
    const body = await fetchJson(
      `${V2_ROOT}/schedule/league/${LEAGUE_ID}/${encodeURIComponent(season)}`,
      { headers: { 'X-API-KEY': productionKey } }
    );
    return { events: Array.isArray(body.schedule) ? body.schedule : [], apiVersion: 'v2' };
  }
  const body = await fetchJson(`${V1_ROOT}/${FREE_KEY}/eventsseason.php?id=${LEAGUE_ID}&s=${encodeURIComponent(season)}`);
  return { events: Array.isArray(body.events) ? body.events : [], apiVersion: 'v1-free' };
}

function asDate(value) {
  if (!value) return null;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function eventInstant(value) {
  const text = String(value || '').trim();
  if (!text) return NaN;
  const normalized = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(text) ? `${text}Z` : text;
  return Date.parse(normalized);
}

function easternDate(value, fallback = '') {
  const timestamp = eventInstant(value);
  if (!Number.isFinite(timestamp)) return String(fallback || '').slice(0, 10);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: LEAGUE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date(timestamp));
  const get = type => parts.find(part => part.type === type)?.value || '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function eventLeagueDate(event = {}) {
  const localDate = String(event.dateEventLocal || '').slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(localDate)) return localDate;
  if (event.strTimestamp) return easternDate(event.strTimestamp, event.dateEvent);
  return String(event.dateEvent || '').slice(0, 10);
}

function eventTimestamp(event) {
  const timestamp = event.strTimestamp || '';
  if (timestamp) {
    const parsed = eventInstant(timestamp);
    if (Number.isFinite(parsed)) return parsed;
  }
  const date = event.dateEvent || event.dateEventLocal || '';
  const time = event.strTime || event.strTimeLocal || '12:00:00';
  const parsed = Date.parse(`${date}T${String(time).replace('Z','')}Z`);
  return Number.isFinite(parsed) ? parsed : Date.parse(`${date}T12:00:00Z`);
}

function inRegularSeason(event, season) {
  const window = REGULAR_SEASON_WINDOWS[season];
  if (!window) return true;
  const eventDateKey = eventLeagueDate(event);
  const eventDate = asDate(eventDateKey);
  const start = asDate(window.start);
  const end = asDate(window.end);
  if (!(eventDate && start && end && eventDate >= start && eventDate <= end)) return false;
  const eventTeams = [event.strHomeTeam, event.strAwayTeam].map(normalizedName).sort();
  return !(SPECIAL_EVENT_EXCLUSIONS[season] || []).some(exclusion =>
    eventDateKey === exclusion.date &&
    (!Array.isArray(exclusion.teams) || exclusion.teams.map(normalizedName).sort().every((team, index) => team === eventTeams[index]))
  );
}

function scoreValue(value) {
  if (value === null || value === undefined) return null;
  const text = String(value).trim();
  if (!text) return null;
  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}

function hasFinalScore(event) {
  const home = scoreValue(event.intHomeScore);
  const away = scoreValue(event.intAwayScore);
  return home !== null && away !== null && home !== away;
}

function isLive(event) {
  if (event.boolCompleted === true) return false;
  if (String(event.strState || '').toLowerCase() === 'in') return true;
  const status = String(event.strStatus || '').trim().toUpperCase();
  if (!status) return false;
  return /(^|\s)(Q[1-4]|[1-4](ST|ND|RD|TH)|OT|HALF(TIME)?)(\s|$)|END\s+(Q[1-4]|[1-4](ST|ND|RD|TH))|IN\s*PROGRESS/.test(status);
}

function isFinished(event) {
  if (!hasFinalScore(event)) return false;
  if (isLive(event)) return false;
  if (event.boolCompleted === true) return true;
  const status = String(event.strStatus || '').toUpperCase();
  if (['FT', 'AET', 'FINAL', 'MATCH FINISHED'].some(value => status.includes(value))) return true;
  const timestamp = eventTimestamp(event);
  return Number.isFinite(timestamp) && timestamp < Date.now();
}

function gameShape(event, fallbackStatus) {
  return {
    id: event.idEvent,
    startTimeUtc: event.strTimestamp || '',
    date: eventLeagueDate(event),
    time: event.strTime || '',
    homeTeam: event.strHomeTeam,
    awayTeam: event.strAwayTeam,
    homeScore: scoreValue(event.intHomeScore),
    awayScore: scoreValue(event.intAwayScore),
    venue: event.strVenue || '',
    status: event.strStatus || fallbackStatus,
    state: event.strState || '',
    period: scoreValue(event.intPeriod),
    clock: event.strClock || '',
    broadcasts: Array.isArray(event.strBroadcasts) ? event.strBroadcasts : [],
    completed: event.boolCompleted === true
  };
}

function teamFromEvent(event, side) {
  const home = side === 'home';
  return { id: home ? event.idHomeTeam : event.idAwayTeam, full_name: home ? event.strHomeTeam : event.strAwayTeam };
}

function officialTeamName(team = {}) {
  return [team.teamCity, team.teamName].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function officialScheduleEvent(game = {}, groupDate = '') {
  const dateTime = game.gameDateTimeUTC || game.gameDateTimeEst || game.gameDateTime || '';
  const date = easternDate(dateTime, String(groupDate || game.gameDate || '').slice(0, 10));
  return {
    idEvent: String(game.gameId || game.id || ''),
    dateEvent: date,
    dateEventLocal: date,
    strTimestamp: game.gameDateTimeUTC || '',
    strHomeTeam: officialTeamName(game.homeTeam),
    strAwayTeam: officialTeamName(game.awayTeam),
    idHomeTeam: String(game.homeTeam?.teamId || ''),
    idAwayTeam: String(game.awayTeam?.teamId || ''),
    strVenue: game.arena?.arenaName || game.arenaName || '',
    strStatus: game.gameStatusText || 'Scheduled',
    strState: Number(game.gameStatus) === 2 ? 'in' : Number(game.gameStatus) === 3 ? 'post' : 'pre',
    intHomeScore: null,
    intAwayScore: null,
    boolCompleted: false
  };
}

async function getOfficialSeasonSchedule(season) {
  if (season < 2027) return [];
  const payload = await fetchJson(OFFICIAL_SCHEDULE_URL);
  const groups = Array.isArray(payload?.leagueSchedule?.gameDates) ? payload.leagueSchedule.gameDates : [];
  return groups.flatMap(group => (Array.isArray(group.games) ? group.games : []).map(game => officialScheduleEvent(game, group.gameDate)))
    .filter(event => event.strHomeTeam && event.strAwayTeam && inRegularSeason(event, season));
}

function mergeScheduleEvents(primary = [], official = []) {
  const map = new Map();
  const keyOf = event => {
    const teams = [event.strHomeTeam, event.strAwayTeam].map(normalizedName).sort().join('|');
    return teams ? `${eventLeagueDate(event)}|${teams}` : '';
  };
  for (const event of primary) map.set(keyOf(event), event);
  for (const event of official) {
    const key = keyOf(event), existing = map.get(key);
    map.set(key, existing ? {
      ...event, ...existing,
      strTimestamp: existing.strTimestamp || event.strTimestamp,
      dateEventLocal: existing.dateEventLocal || event.dateEventLocal,
      strVenue: existing.strVenue || event.strVenue,
      strStatus: existing.strStatus || event.strStatus
    } : event);
  }
  return [...map.values()].filter(Boolean);
}

function recordLabel(wins, losses) { return `${wins}-${losses}`; }
function gamesBack(leader, record) {
  if (!leader || leader === record) return 0;
  return ((leader.wins - record.wins) + (record.losses - leader.losses)) / 2;
}

function enrichRankings(records, rankKey = 'rank') {
  const sorted = [...records].sort((a, b) =>
    Number(b.win_percentage) - Number(a.win_percentage) ||
    b.wins - a.wins || a.losses - b.losses ||
    a.team.full_name.localeCompare(b.team.full_name)
  );
  const leader = sorted[0] || null;
  return sorted.map((record, index) => ({ ...record, [rankKey]: index + 1, games_back: Number.isFinite(Number(record.games_back)) ? Number(record.games_back) : gamesBack(leader, record) }));
}

function deriveStandings(events, season = 2026) {
  const records = new Map();
  function ensure(team) {
    if (!team?.id || !team?.full_name) return null;
    if (!records.has(team.id)) {
      records.set(team.id, {
        team, conference: conferenceForTeam(team.full_name, season), wins: 0, losses: 0,
        homeWins: 0, homeLosses: 0, roadWins: 0, roadLosses: 0,
        confWins: 0, confLosses: 0, games: []
      });
    }
    return records.get(team.id);
  }

  for (const event of events) {
    if (!isFinished(event)) continue;
    const home = ensure(teamFromEvent(event, 'home'));
    const away = ensure(teamFromEvent(event, 'away'));
    if (!home || !away) continue;
    const homeScore = scoreValue(event.intHomeScore);
    const awayScore = scoreValue(event.intAwayScore);
    if (homeScore === null || awayScore === null || homeScore === awayScore) continue;
    const homeWon = homeScore > awayScore;
    const sameConference = home.conference !== 'Unknown' && home.conference === away.conference;
    const sortKey = `${event.strTimestamp || event.dateEvent || ''}-${event.strTime || ''}-${event.idEvent || ''}`;

    if (homeWon) {
      home.wins++; home.homeWins++; away.losses++; away.roadLosses++;
      if (sameConference) { home.confWins++; away.confLosses++; }
    } else {
      home.losses++; home.homeLosses++; away.wins++; away.roadWins++;
      if (sameConference) { home.confLosses++; away.confWins++; }
    }
    home.games.push({ sortKey, won: homeWon });
    away.games.push({ sortKey, won: !homeWon });
  }

  const baseRecords = [...records.values()].map(record => {
    const played = record.wins + record.losses;
    const recentGames = [...record.games].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
    const latest = recentGames[0];
    let streakCount = 0;
    if (latest) {
      for (const game of recentGames) {
        if (game.won !== latest.won) break;
        streakCount++;
      }
    }
    const lastTen = recentGames.slice(0, 10);
    const lastTenWins = lastTen.filter(game => game.won).length;
    return {
      team: record.team,
      conference: record.conference,
      wins: record.wins,
      losses: record.losses,
      win_percentage: played ? record.wins / played : 0,
      conference_record: recordLabel(record.confWins, record.confLosses),
      conference_wins: record.confWins,
      conference_losses: record.confLosses,
      home_record: recordLabel(record.homeWins, record.homeLosses),
      road_record: recordLabel(record.roadWins, record.roadLosses),
      streak: latest ? `${latest.won ? 'W' : 'L'}${streakCount}` : '—',
      last_ten: recordLabel(lastTenWins, lastTen.length - lastTenWins),
      games_played: played
    };
  });

  return standingsFromRecords(baseRecords, season);
}

function blankStandings(season = 2027) {
  const records = seasonTeamNames(season).map(name => ({
    team: { id: normalizedName(name), full_name: name },
    conference: conferenceForTeam(name, season),
    wins: 0, losses: 0, win_percentage: 0,
    conference_record: '0-0', home_record: '0-0', road_record: '0-0',
    streak: '—', last_ten: '0-0', games_played: 0, games_back: 0
  }));
  return standingsFromRecords(records, season);
}

function standingsFromRecords(records, season = 2026) {
  const withConference = records.map(record => ({
    ...record,
    conference: record.conference || conferenceForTeam(record.team?.full_name, season)
  }));
  const overall = enrichRankings(withConference, 'overall_rank').map(record => ({ ...record, playoff_seed: record.overall_rank }));
  const eastern = enrichRankings(withConference.filter(record => record.conference === 'Eastern'), 'conference_rank');
  const western = enrichRankings(withConference.filter(record => record.conference === 'Western'), 'conference_rank');
  return { overall, conferences: { eastern, western } };
}

function standingsFromOfficialRecords(records) {
  const overall = [...records]
    .sort((a, b) => Number(a.overall_rank || 999) - Number(b.overall_rank || 999))
    .map((record, index) => ({ ...record, overall_rank: Number(record.overall_rank) || index + 1, playoff_seed: Number(record.overall_rank) || index + 1 }));
  const conferenceRows = conference => overall
    .filter(record => record.conference === conference)
    .sort((a, b) => Number(a.conference_rank || 999) - Number(b.conference_rank || 999))
    .map((record, index) => ({
      ...record,
      conference_rank: Number(record.conference_rank) || index + 1,
      games_back: Number.isFinite(Number(record.conference_games_back)) ? Number(record.conference_games_back) : gamesBack(overall[0], record)
    }));
  return { overall, conferences: { eastern: conferenceRows('Eastern'), western: conferenceRows('Western') } };
}

function guaranteedPlayoffStatuses(records, season) {
  const seasonGames = REGULAR_SEASON_GAME_COUNTS[season];
  if (!seasonGames || records.length < PLAYOFF_BERTHS) return new Map();
  const cutoffWins = Number(records[PLAYOFF_BERTHS - 1]?.wins);
  if (!Number.isFinite(cutoffWins)) return new Map();
  const maximumWins = record => Number(record.wins) + Math.max(0, seasonGames - Number(record.games_played || 0));
  return new Map(records.map(record => {
    const key = normalizedName(record.team?.full_name);
    const maxWins = maximumWins(record);
    if (maxWins < cutoffWins) return [key, 'eliminated'];
    const possibleTeamsAtOrAbove = records.filter(other =>
      normalizedName(other.team?.full_name) !== key && maximumWins(other) >= Number(record.wins)
    ).length;
    if (possibleTeamsAtOrAbove < PLAYOFF_BERTHS) return [key, 'clinched'];
    return [key, null];
  }).filter(([, status]) => status));
}

function pastGames(events, limit = 500) {
  return events.filter(event => isFinished(event) && hasFinalScore(event))
    .sort((a, b) => eventTimestamp(b) - eventTimestamp(a))
    .slice(0, limit)
    .map(event => gameShape(event, 'Final'));
}

function liveGames(events, limit = 16) {
  return events
    .filter(event => isLive(event))
    .sort((a, b) => eventTimestamp(a) - eventTimestamp(b))
    .slice(0, limit)
    .map(event => gameShape(event, 'Live'));
}

function addScheduleContext(games, schedule) {
  return games.map(game => {
    const match = schedule.find(event =>
      normalizedName(event.strHomeTeam) === normalizedName(game.homeTeam) &&
      normalizedName(event.strAwayTeam) === normalizedName(game.awayTeam)
    );
    if (!match) return game;
    return {
      ...game,
      venue: game.venue || match.strVenue || '',
      broadcasts: game.broadcasts.length ? game.broadcasts : (Array.isArray(match.strBroadcasts) ? match.strBroadcasts : [])
    };
  });
}

function upcomingGames(events, limit = 500) {
  const now = Date.now();
  return events
    .filter(event => !isFinished(event) && !isLive(event) && Number.isFinite(eventTimestamp(event)) && eventTimestamp(event) >= now)
    .sort((a, b) => eventTimestamp(a) - eventTimestamp(b))
    .slice(0, limit)
    .map(event => gameShape(event, 'Scheduled'));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const requestedSeason = Number(req.query.season);
  const season = Number.isInteger(requestedSeason) && requestedSeason >= 1997 && requestedSeason <= 2100 ? requestedSeason : 2027;
  const productionKey = String(process.env.THESPORTSDB_API_KEY || '').trim();
  const providerErrors = [];
  let sportsDbEvents = [];
  let apiVersion = productionKey ? 'v2' : 'v1-free';
  let espnEvents = [];
  let espnStandings = [];
  let officialStandings = [];
  let officialLiveEvents = [];
  let officialScheduleEvents = [];

  try {
    const result = await getSeasonSchedule(season, productionKey);
    sportsDbEvents = result.events;
    apiVersion = result.apiVersion;
  } catch (error) {
    providerErrors.push({ source: 'TheSportsDB', message: error.message, status: error.status || null });
  }

  const [scoreboardResult, standingsResult, officialStandingsResult, officialLiveResult, officialScheduleResult] = await Promise.allSettled([
    getWnbaScoreboard(season),
    getWnbaStandings(season),
    getOfficialStandings(season),
    getWnbaLiveScoreboard(),
    getOfficialSeasonSchedule(season)
  ]);
  if (scoreboardResult.status === 'fulfilled') espnEvents = scoreboardResult.value;
  else providerErrors.push({ source: 'SportsDataverse/WeHoop ESPN scoreboard', message: scoreboardResult.reason.message, status: scoreboardResult.reason.status || null });
  if (standingsResult.status === 'fulfilled') espnStandings = standingsResult.value;
  else providerErrors.push({ source: 'SportsDataverse/WeHoop ESPN standings', message: standingsResult.reason.message, status: standingsResult.reason.status || null });
  if (officialStandingsResult.status === 'fulfilled') officialStandings = officialStandingsResult.value;
  else providerErrors.push({ source: 'Official WNBA statistics standings', message: officialStandingsResult.reason.message, status: officialStandingsResult.reason.status || null });
  if (officialLiveResult.status === 'fulfilled') officialLiveEvents = officialLiveResult.value;
  else providerErrors.push({ source: 'Official WNBA live scoreboard', message: officialLiveResult.reason.message, status: officialLiveResult.reason.status || null });
  if (officialScheduleResult.status === 'fulfilled') officialScheduleEvents = officialScheduleResult.value;
  else if (season >= 2027) providerErrors.push({ source: 'Official WNBA schedule', message: officialScheduleResult.reason.message, status: officialScheduleResult.reason.status || null });

  const sportsDbRegular = sportsDbEvents.filter(event => inRegularSeason(event, season));
  const espnRegular = espnEvents.map(scoreboardToSportsDbShape).filter(event => inRegularSeason(event, season));
  const seasonOfficialStandings = standingsBelongToSeason(officialStandings, season) ? officialStandings : [];
  const seasonEspnStandings = standingsBelongToSeason(espnStandings, season) ? espnStandings : [];
  const expectedRegularSeasonEvents = REGULAR_SEASON_EVENT_COUNTS[season] || null;
  const completeThreshold = expectedRegularSeasonEvents || 100;
  const sportsDbComplete = sportsDbRegular.length >= completeThreshold;
  const espnComplete = espnRegular.length >= completeThreshold;
  const officialScheduleComplete = expectedRegularSeasonEvents ? officialScheduleEvents.length >= expectedRegularSeasonEvents : false;
  const useSportsDb = sportsDbComplete || (!espnComplete && sportsDbRegular.length >= espnRegular.length);
  const providerEvents = useSportsDb ? sportsDbRegular : espnRegular;
  const primaryEvents = mergeScheduleEvents(providerEvents, officialScheduleEvents);
  const eventSource = officialScheduleComplete ? 'Official WNBA schedule + live score feeds' : useSportsDb ? 'TheSportsDB' : 'SportsDataverse/WeHoop ESPN bridge';

  let standingsData;
  let standingsSource;
  const hasSeasonResults = primaryEvents.some(isFinished) || hasPlayedStandings(seasonOfficialStandings) || hasPlayedStandings(seasonEspnStandings);
  if (season >= 2027 && !hasSeasonResults) {
    standingsData = blankStandings(season);
    standingsSource = '2027 season has not started';
  } else if (seasonOfficialStandings.length >= 12) {
    standingsData = standingsFromOfficialRecords(seasonOfficialStandings);
    standingsSource = 'Official WNBA statistics';
  } else if (sportsDbComplete) {
    standingsData = deriveStandings(sportsDbRegular, season);
    standingsSource = 'TheSportsDB';
  } else if (seasonEspnStandings.length) {
    standingsData = standingsFromRecords(seasonEspnStandings, season);
    standingsSource = 'SportsDataverse/WeHoop ESPN bridge';
  } else {
    standingsData = deriveStandings(primaryEvents, season);
    standingsSource = eventSource;
  }

  // ESPN publishes the official x/e playoff markers. Preserve them even when
  // the more complete event feed supplies the displayed standings records.
  const playoffStatusByTeam = new Map((season >= 2027 && !hasSeasonResults ? [] : seasonEspnStandings)
    .filter(record => record.playoff_status)
    .map(record => [normalizedName(record.team?.full_name), record.playoff_status]));
  const withPlayoffStatus = record => ({
    ...record,
    playoff_status: playoffStatusByTeam.get(normalizedName(record.team?.full_name)) || record.playoff_status || null
  });
  standingsData = {
    overall: standingsData.overall.map(withPlayoffStatus),
    conferences: {
      eastern: standingsData.conferences.eastern.map(withPlayoffStatus),
      western: standingsData.conferences.western.map(withPlayoffStatus)
    }
  };
  const guaranteedStatusByTeam = guaranteedPlayoffStatuses(standingsData.overall, season);
  const withGuaranteedStatus = record => ({
    ...record,
    playoff_status: record.playoff_status || guaranteedStatusByTeam.get(normalizedName(record.team?.full_name)) || null
  });
  standingsData = {
    overall: standingsData.overall.map(withGuaranteedStatus),
    conferences: {
      eastern: standingsData.conferences.eastern.map(withGuaranteedStatus),
      western: standingsData.conferences.western.map(withGuaranteedStatus)
    }
  };

  const completedGames = pastGames(primaryEvents);
  const seasonLiveEvents = officialLiveEvents.filter(event => inRegularSeason(event, season));
  const currentGames = addScheduleContext(liveGames(seasonLiveEvents.length ? seasonLiveEvents : espnRegular.length ? espnRegular : primaryEvents), primaryEvents);
  const scheduledGames = upcomingGames(primaryEvents);
  const scheduleComplete = expectedRegularSeasonEvents ? primaryEvents.length >= expectedRegularSeasonEvents || officialScheduleComplete : primaryEvents.length >= 100;
  const fullSeasonAccess = sportsDbComplete || espnComplete || officialScheduleComplete || standingsData.overall.length >= 10;

  if (!primaryEvents.length && !standingsData.overall.length) {
    return res.status(502).json({
      error: 'No live WNBA data provider returned usable data.',
      configured: Boolean(productionKey),
      season,
      providerErrors
    });
  }

  res.setHeader('Cache-Control', currentGames.length ? 's-maxage=15, stale-while-revalidate=30' : 's-maxage=300, stale-while-revalidate=600');
  return res.status(200).json({
    configured: Boolean(productionKey),
    source: officialScheduleComplete
      ? 'Official WNBA 2027 schedule + verified live score feeds'
      : seasonOfficialStandings.length >= 12
        ? 'Official WNBA statistics + TheSportsDB schedule + SportsDataverse/WeHoop ESPN backup'
        : sportsDbComplete ? 'TheSportsDB + SportsDataverse/WeHoop ESPN backup' : 'SportsDataverse/WeHoop ESPN bridge + TheSportsDB backup',
    sources: ['Official WNBA schedule', 'Official WNBA statistics', 'TheSportsDB', 'Official WNBA live scoreboard', 'SportsDataverse/WeHoop ESPN bridge'],
    eventSource,
    liveSource: officialLiveEvents.length ? 'Official WNBA live scoreboard' : espnRegular.length ? 'SportsDataverse/WeHoop ESPN bridge' : eventSource,
    standingsSource,
    wehoopFallbackActive: !sportsDbComplete && (espnRegular.length > 0 || espnStandings.length > 0),
    apiVersion,
    season,
    seasonStatus: season === 2027 ? (new Date().toLocaleDateString('en-CA', { timeZone: LEAGUE_TIME_ZONE }) < '2027-05-07' ? 'preseason' : new Date().toLocaleDateString('en-CA', { timeZone: LEAGUE_TIME_ZONE }) > '2027-09-16' ? 'complete' : 'regular') : season < 2027 ? 'complete' : 'upcoming',
    updatedAt: new Date().toISOString(),
    eventCount: primaryEvents.length,
    regularSeasonEventCount: primaryEvents.length,
    expectedRegularSeasonEventCount: expectedRegularSeasonEvents,
    scheduleComplete,
    fullSeasonAccess,
    standings: standingsData.overall,
    conferenceStandings: standingsData.conferences,
    pastGames: completedGames,
    recentResults: completedGames,
    liveGames: currentGames,
    upcomingGames: scheduledGames,
    providerErrors,
    providerMessage: fullSeasonAccess
      ? (!scheduleComplete && expectedRegularSeasonEvents
          ? `The schedule feed returned ${primaryEvents.length} of ${expectedRegularSeasonEvents} regular-season games; standings remain available while the schedule reconnects.`
          : !sportsDbComplete && eventSource.includes('WeHoop') ? 'Primary feed gaps are being filled by the SportsDataverse/WeHoop ESPN bridge.' : null)
      : 'Live providers returned partial season coverage; We Know the W is showing only verified returned data.'
  });
};

module.exports.__test = {
  easternDate,
  eventInstant,
  eventLeagueDate,
  eventTimestamp,
  gameShape,
  inRegularSeason
};


