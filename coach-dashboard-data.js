/* Coach dashboard records compiled through Oct. 31, 2026. Standings, playoff stage, head-coach Finals history and point notes are checked against linked WNBA and Basketball-Reference sources. */
var COURTSIDE_TEAMS = [{"name":"Atlanta Dream","slug":"atlanta-dream","primary":"#E31837","secondary":"#418FDE","href":"/team.html?team=atlanta-dream"},{"name":"Chicago Sky","slug":"chicago-sky","primary":"#5098CD","secondary":"#FDBB30","href":"/team.html?team=chicago-sky"},{"name":"Connecticut Sun","slug":"connecticut-sun","primary":"#F05A28","secondary":"#0F1736","href":"/team.html?team=connecticut-sun"},{"name":"Dallas Wings","slug":"dallas-wings","primary":"#C8102E","secondary":"#0065A8","href":"/team.html?team=dallas-wings"},{"name":"Golden State Valkyries","slug":"golden-state-valkyries","primary":"#6F39B7","secondary":"#E3FE3A","href":"/team.html?team=golden-state-valkyries"},{"name":"Indiana Fever","slug":"indiana-fever","primary":"#E03A3E","secondary":"#FEED00","href":"/team.html?team=indiana-fever"},{"name":"Las Vegas Aces","slug":"las-vegas-aces","primary":"#111111","secondary":"#D0B45C","href":"/team.html?team=las-vegas-aces"},{"name":"Los Angeles Sparks","slug":"los-angeles-sparks","primary":"#552583","secondary":"#FDB927","href":"/team.html?team=los-angeles-sparks"},{"name":"Minnesota Lynx","slug":"minnesota-lynx","primary":"#236192","secondary":"#78BE20","href":"/team.html?team=minnesota-lynx"},{"name":"New York Liberty","slug":"new-york-liberty","primary":"#00685E","secondary":"#6ECEB2","href":"/team.html?team=new-york-liberty"},{"name":"Phoenix Mercury","slug":"phoenix-mercury","primary":"#CB6015","secondary":"#201747","href":"/team.html?team=phoenix-mercury"},{"name":"Portland Fire","slug":"portland-fire","primary":"#C8102E","secondary":"#111111","href":"/team.html?team=portland-fire"},{"name":"Seattle Storm","slug":"seattle-storm","primary":"#2C5234","secondary":"#FFC72C","href":"/team.html?team=seattle-storm"},{"name":"Toronto Tempo","slug":"toronto-tempo","primary":"#B7192D","secondary":"#103C5B","href":"/team.html?team=toronto-tempo"},{"name":"Washington Mystics","slug":"washington-mystics","primary":"#0C2340","secondary":"#C8102E","href":"/team.html?team=washington-mystics"}];
var COURT_TO_CLIPBOARD = [{"name":"Becky Hammon","role":"Las Vegas Aces · WNBA player to head coach","path":"Before coaching, Hammon built a 16-season WNBA playing career."},{"name":"Stephanie White","role":"Indiana Fever · WNBA player to head coach","path":"White moved from a WNBA playing career into head coaching."},{"name":"Sandy Brondello","role":"Toronto Tempo · WNBA player to head coach","path":"Brondello played in the WNBA before a coaching career that includes two championships."}];
var COURTSIDE_COACHES = [{"name":"Karl Smesko","team":"Atlanta Dream","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Atlanta Dream","isCurrent":true},{"name":"Tyler Marsh","team":"Chicago Sky","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Chicago Sky","isCurrent":true},{"name":"Rachid Meziane","team":"Connecticut Sun","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Connecticut Sun","isCurrent":true},{"name":"Jose Fernandez","team":"Dallas Wings","summary":"First WNBA head-coaching season in 2026.","role":"Head Coach · Dallas Wings","isCurrent":true},{"name":"Natalie Nakase","team":"Golden State Valkyries","summary":"2026 WNBA champion and the first Asian-American coach to win a WNBA title; 2025 Coach of the Year.","role":"Head Coach · Golden State Valkyries","isCurrent":true},{"name":"Stephanie White","team":"Indiana Fever","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Indiana Fever","isCurrent":true},{"name":"Lynne Roberts","team":"Los Angeles Sparks","summary":"Led Los Angeles through the 2026 season; the Sparks announced they were parting ways with her on Sept. 25, 2026.","role":"Former Head Coach · Los Angeles Sparks · 2024–2026","isCurrent":false},{"name":"Becky Hammon","team":"Las Vegas Aces","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Las Vegas Aces","isCurrent":true},{"name":"Cheryl Reeve","team":"Minnesota Lynx","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Minnesota Lynx","isCurrent":true},{"name":"Chris DeMarco","team":"New York Liberty","summary":"Led New York through the 2026 season. The Liberty announced his departure on Nov. 3, 2026.","role":"Former Head Coach · New York Liberty · 2026","isCurrent":false},{"name":"Nate Tibbetts","team":"Phoenix Mercury","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Phoenix Mercury","isCurrent":true},{"name":"Alex Sarama","team":"Portland Fire","summary":"First WNBA head-coaching season in 2026.","role":"Head Coach · Portland Fire","isCurrent":true},{"name":"Sonia Raman","team":"Seattle Storm","summary":"First WNBA head-coaching season in 2026.","role":"Head Coach · Seattle Storm","isCurrent":true},{"name":"Sandy Brondello","team":"Toronto Tempo","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Toronto Tempo","isCurrent":true},{"name":"Sydney Johnson","team":"Washington Mystics","summary":"2026 head coach. Career regular-season and playoff records appear in the dashboard.","role":"Head Coach · Washington Mystics","isCurrent":true}];
var COURTSIDE_COACH_STATS = [
  {
    "name": "Karl Smesko",
    "team": "Atlanta Dream",
    "isCurrent": true,
    "season2026": {
      "wins": 30,
      "losses": 14
    },
    "seasonPlayoffs2026": {
      "wins": 8,
      "losses": 4
    },
    "careerRegular": {
      "wins": 60,
      "losses": 28
    },
    "careerPlayoffs": {
      "wins": 9,
      "losses": 6
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 30,
      "losses": 14
    },
    "team2026": {
      "wins": 30,
      "losses": 14
    },
    "playoffStage2026": "finalist",
    "finalsYears": [
      2026
    ],
    "seasonsToFirstFinal": 2,
    "impactPoints": 2.5,
    "impactNote": "Atlanta won its first playoff series since 2016 and reached the Finals for the first time since 2013.",
    "impactSource": "https://dream.wnba.com/news/dream-heads-to-wnba-finals-after-sweeping-liberty",
    "coachingYears": [
      2025,
      2026
    ]
  },
  {
    "name": "Tyler Marsh",
    "team": "Chicago Sky",
    "isCurrent": true,
    "season2026": {
      "wins": 16,
      "losses": 28
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 26,
      "losses": 62
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 0
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 10,
      "losses": 34
    },
    "team2026": {
      "wins": 16,
      "losses": 28
    },
    "playoffStage2026": "missed",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 1,
    "impactNote": "Chicago improved from 10–34 to 16–28 in Marsh’s second WNBA season.",
    "impactSource": "https://www.basketball-reference.com/wnba/years/2025_standings.html",
    "coachingYears": [
      2025,
      2026
    ]
  },
  {
    "name": "Rachid Meziane",
    "team": "Connecticut Sun",
    "isCurrent": true,
    "season2026": {
      "wins": 11,
      "losses": 33
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 22,
      "losses": 66
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 0
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [
      "2026 regular-season line reflects the coach's 40 games; the team finished 11–33."
    ],
    "team2025": {
      "wins": 11,
      "losses": 33
    },
    "team2026": {
      "wins": 11,
      "losses": 33
    },
    "playoffStage2026": "missed",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2025,
      2026
    ]
  },
  {
    "name": "Jose Fernandez",
    "team": "Dallas Wings",
    "isCurrent": true,
    "season2026": {
      "wins": 27,
      "losses": 17
    },
    "seasonPlayoffs2026": {
      "wins": 1,
      "losses": 2
    },
    "careerRegular": {
      "wins": 27,
      "losses": 17
    },
    "careerPlayoffs": {
      "wins": 1,
      "losses": 2
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 10,
      "losses": 34
    },
    "team2026": {
      "wins": 27,
      "losses": 17
    },
    "playoffStage2026": "quarterfinal",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 2.5,
    "impactNote": "Dallas improved from 10–34 to 27–17 and returned to the playoffs after missing in 2024 and 2025.",
    "impactSource": "https://wings.wnba.com/news/dallas-wings-clinch-2026-playoff-berth",
    "coachingYears": [
      2026
    ]
  },
  {
    "name": "Natalie Nakase",
    "team": "Golden State Valkyries",
    "isCurrent": true,
    "season2026": {
      "wins": 32,
      "losses": 12
    },
    "seasonPlayoffs2026": {
      "wins": 9,
      "losses": 4
    },
    "careerRegular": {
      "wins": 55,
      "losses": 33
    },
    "careerPlayoffs": {
      "wins": 9,
      "losses": 6
    },
    "titles": [
      2026
    ],
    "coyYears": [
      2025
    ],
    "distinctions": [
      "First Asian-American coach to win a WNBA title"
    ],
    "team2025": {
      "wins": 23,
      "losses": 21
    },
    "team2026": {
      "wins": 32,
      "losses": 12
    },
    "playoffStage2026": "champion",
    "playoffsThrough": "through Oct. 31",
    "finalsYears": [
      2026
    ],
    "seasonsToFirstFinal": 2,
    "impactPoints": 2.5,
    "impactNote": "Golden State won the 2026 title in its second season. Nakase is the first Asian-American coach to win a WNBA title and had already been named 2025 Coach of the Year.",
    "impactSource": "https://www.wnba.com/news/2026-finals-valkyries-dream-game-7-recap",
    "expansionSeasons": [
      {
        "year": 2025,
        "age": 1,
        "wins": 23,
        "losses": 21
      },
      {
        "year": 2026,
        "age": 2,
        "wins": 32,
        "losses": 12
      }
    ],
    "coachingYears": [
      2025,
      2026
    ]
  },
  {
    "name": "Stephanie White",
    "team": "Indiana Fever",
    "isCurrent": true,
    "season2026": {
      "wins": 28,
      "losses": 16
    },
    "seasonPlayoffs2026": {
      "wins": 1,
      "losses": 2
    },
    "careerRegular": {
      "wins": 144,
      "losses": 92
    },
    "careerPlayoffs": {
      "wins": 18,
      "losses": 19
    },
    "titles": [],
    "coyYears": [
      2023
    ],
    "distinctions": [],
    "team2025": {
      "wins": 24,
      "losses": 20
    },
    "team2026": {
      "wins": 28,
      "losses": 16
    },
    "playoffStage2026": "quarterfinal",
    "finalsYears": [
      2015
    ],
    "seasonsToFirstFinal": 1,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2015,
      2016,
      2023,
      2024,
      2025,
      2026
    ]
  },
  {
    "name": "Lynne Roberts",
    "team": "Los Angeles Sparks",
    "isCurrent": false,
    "season2026": {
      "wins": 16,
      "losses": 28
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 37,
      "losses": 51
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 0
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 21,
      "losses": 23
    },
    "team2026": {
      "wins": 16,
      "losses": 28
    },
    "playoffStage2026": "missed",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2025,
      2026
    ]
  },
  {
    "name": "Becky Hammon",
    "team": "Las Vegas Aces",
    "isCurrent": true,
    "season2026": {
      "wins": 31,
      "losses": 13
    },
    "seasonPlayoffs2026": {
      "wins": 2,
      "losses": 4
    },
    "careerRegular": {
      "wins": 148,
      "losses": 56
    },
    "careerPlayoffs": {
      "wins": 30,
      "losses": 13
    },
    "titles": [
      2022,
      2023,
      2025
    ],
    "coyYears": [
      2022
    ],
    "distinctions": [],
    "team2025": {
      "wins": 30,
      "losses": 14
    },
    "team2026": {
      "wins": 31,
      "losses": 13
    },
    "playoffStage2026": "semifinal",
    "finalsYears": [
      2022,
      2023,
      2025
    ],
    "seasonsToFirstFinal": 1,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2022,
      2023,
      2024,
      2025,
      2026
    ]
  },
  {
    "name": "Cheryl Reeve",
    "team": "Minnesota Lynx",
    "isCurrent": true,
    "season2026": {
      "wins": 33,
      "losses": 11
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 2
    },
    "careerRegular": {
      "wins": 397,
      "losses": 201
    },
    "careerPlayoffs": {
      "wins": 52,
      "losses": 33
    },
    "titles": [
      2011,
      2013,
      2015,
      2017
    ],
    "coyYears": [
      2011,
      2016,
      2020,
      2024,
      2026
    ],
    "distinctions": [],
    "team2025": {
      "wins": 34,
      "losses": 10
    },
    "team2026": {
      "wins": 33,
      "losses": 11
    },
    "playoffStage2026": "quarterfinal",
    "finalsYears": [
      2011,
      2012,
      2013,
      2015,
      2016,
      2017,
      2024
    ],
    "seasonsToFirstFinal": 2,
    "impactPoints": 1.5,
    "impactNote": "Reeve set the WNBA career regular-season wins record and won her fifth Coach of the Year award in 2026.",
    "impactSource": "https://www.wnba.com/news/reeve-named-2026-coach-of-the-year",
    "coachingYears": [
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019,
      2020,
      2021,
      2022,
      2023,
      2024,
      2025,
      2026
    ]
  },
  {
    "name": "Chris DeMarco",
    "team": "New York Liberty",
    "isCurrent": false,
    "season2026": {
      "wins": 26,
      "losses": 18
    },
    "seasonPlayoffs2026": {
      "wins": 2,
      "losses": 3
    },
    "careerRegular": {
      "wins": 26,
      "losses": 18
    },
    "careerPlayoffs": {
      "wins": 2,
      "losses": 3
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 27,
      "losses": 17
    },
    "team2026": {
      "wins": 26,
      "losses": 18
    },
    "playoffStage2026": "semifinal",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 0.5,
    "impactNote": "In his first WNBA head-coaching season, DeMarco took the defending champion Liberty to the semifinals.",
    "impactSource": "https://www.wnba.com/playoffs/2026",
    "coachingYears": [
      2026
    ]
  },
  {
    "name": "Nate Tibbetts",
    "team": "Phoenix Mercury",
    "isCurrent": true,
    "season2026": {
      "wins": 16,
      "losses": 28
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 62,
      "losses": 66
    },
    "careerPlayoffs": {
      "wins": 5,
      "losses": 8
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 27,
      "losses": 17
    },
    "team2026": {
      "wins": 16,
      "losses": 28
    },
    "playoffStage2026": "missed",
    "finalsYears": [
      2025
    ],
    "seasonsToFirstFinal": 2,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2024,
      2025,
      2026
    ]
  },
  {
    "name": "Alex Sarama",
    "team": "Portland Fire",
    "isCurrent": true,
    "season2026": {
      "wins": 17,
      "losses": 27
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 17,
      "losses": 27
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 0
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": null,
    "team2026": {
      "wins": 17,
      "losses": 27
    },
    "playoffStage2026": "missed",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "expansionSeasons": [
      {
        "year": 2026,
        "age": 1,
        "wins": 17,
        "losses": 27
      }
    ],
    "coachingYears": [
      2026
    ]
  },
  {
    "name": "Sonia Raman",
    "team": "Seattle Storm",
    "isCurrent": true,
    "season2026": {
      "wins": 8,
      "losses": 36
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 8,
      "losses": 36
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 0
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 23,
      "losses": 21
    },
    "team2026": {
      "wins": 8,
      "losses": 36
    },
    "playoffStage2026": "missed",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "coachingYears": [
      2026
    ]
  },
  {
    "name": "Sandy Brondello",
    "team": "Toronto Tempo",
    "isCurrent": true,
    "season2026": {
      "wins": 11,
      "losses": 33
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 0
    },
    "careerRegular": {
      "wins": 282,
      "losses": 214
    },
    "careerPlayoffs": {
      "wins": 40,
      "losses": 32
    },
    "titles": [
      2014,
      2024
    ],
    "coyYears": [
      2014
    ],
    "distinctions": [],
    "team2025": null,
    "team2026": {
      "wins": 11,
      "losses": 33
    },
    "playoffStage2026": "missed",
    "finalsYears": [
      2014,
      2021,
      2023,
      2024
    ],
    "seasonsToFirstFinal": 5,
    "impactPoints": 0,
    "impactNote": "",
    "impactSource": "",
    "expansionSeasons": [
      {
        "year": 2026,
        "age": 1,
        "wins": 11,
        "losses": 33
      }
    ],
    "coachingYears": [
      2010,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019,
      2020,
      2021,
      2022,
      2023,
      2024,
      2025,
      2026
    ]
  },
  {
    "name": "Sydney Johnson",
    "team": "Washington Mystics",
    "isCurrent": true,
    "season2026": {
      "wins": 28,
      "losses": 16
    },
    "seasonPlayoffs2026": {
      "wins": 0,
      "losses": 2
    },
    "careerRegular": {
      "wins": 44,
      "losses": 44
    },
    "careerPlayoffs": {
      "wins": 0,
      "losses": 2
    },
    "titles": [],
    "coyYears": [],
    "distinctions": [],
    "team2025": {
      "wins": 16,
      "losses": 28
    },
    "team2026": {
      "wins": 28,
      "losses": 16
    },
    "playoffStage2026": "quarterfinal",
    "finalsYears": [],
    "seasonsToFirstFinal": null,
    "impactPoints": 2.5,
    "impactNote": "Washington improved from 16–28 to 28–16 and returned to the playoffs after missing in both 2024 and 2025.",
    "impactSource": "https://www.basketball-reference.com/wnba/years/2025_standings.html",
    "coachingYears": [
      2025,
      2026
    ]
  }
];

/* Expansion cohorts: original 1997 teams and relocations excluded. */
window.WKTW_EXPANSION_HISTORY = [
  {
    "team": "Detroit Shock",
    "year": 1998,
    "coach": "Nancy Lieberman",
    "wins": 17,
    "losses": 13,
    "secondCoach": "Nancy Lieberman",
    "w2": 15,
    "l2": 17,
    "code": "DET"
  },
  {
    "team": "Washington Mystics",
    "year": 1998,
    "coach": "Jim Lewis / Cathy Parson",
    "wins": 3,
    "losses": 27,
    "secondCoach": "Nancy Darsch",
    "w2": 12,
    "l2": 20,
    "code": "WAS"
  },
  {
    "team": "Minnesota Lynx",
    "year": 1999,
    "coach": "Brian Agler",
    "wins": 15,
    "losses": 17,
    "secondCoach": "Brian Agler",
    "w2": 15,
    "l2": 17,
    "code": "MIN"
  },
  {
    "team": "Orlando Miracle",
    "year": 1999,
    "coach": "Carolyn Peck",
    "wins": 15,
    "losses": 17,
    "secondCoach": "Carolyn Peck",
    "w2": 16,
    "l2": 16,
    "code": "ORL"
  },
  {
    "team": "Miami Sol",
    "year": 2000,
    "coach": "Ron Rothstein",
    "wins": 13,
    "losses": 19,
    "secondCoach": "Ron Rothstein",
    "w2": 20,
    "l2": 12,
    "code": "MIA"
  },
  {
    "team": "Portland Fire",
    "year": 2000,
    "coach": "Linda Hargrove",
    "wins": 10,
    "losses": 22,
    "secondCoach": "Linda Hargrove",
    "w2": 11,
    "l2": 21,
    "code": "POR"
  },
  {
    "team": "Indiana Fever",
    "year": 2000,
    "coach": "Anne Donovan",
    "wins": 9,
    "losses": 23,
    "secondCoach": "Nell Fortner",
    "w2": 10,
    "l2": 22,
    "code": "IND"
  },
  {
    "team": "Seattle Storm",
    "year": 2000,
    "coach": "Lin Dunn",
    "wins": 6,
    "losses": 26,
    "secondCoach": "Lin Dunn",
    "w2": 10,
    "l2": 22,
    "code": "SEA"
  },
  {
    "team": "Chicago Sky",
    "year": 2006,
    "coach": "Dave Cowens",
    "wins": 5,
    "losses": 29,
    "secondCoach": "Bo Overton",
    "w2": 14,
    "l2": 20,
    "code": "CHI"
  },
  {
    "team": "Atlanta Dream",
    "year": 2008,
    "coach": "Marynell Meadors",
    "wins": 4,
    "losses": 30,
    "secondCoach": "Marynell Meadors",
    "w2": 18,
    "l2": 16,
    "code": "ATL"
  },
  {
    "team": "Golden State Valkyries",
    "year": 2025,
    "coach": "Natalie Nakase",
    "wins": 23,
    "losses": 21,
    "secondCoach": "Natalie Nakase",
    "w2": 32,
    "l2": 12,
    "code": "GS"
  },
  {
    "team": "Portland Fire",
    "year": 2026,
    "coach": "Alex Sarama",
    "wins": 17,
    "losses": 27,
    "secondCoach": null,
    "w2": null,
    "l2": null,
    "code": "POR"
  },
  {
    "team": "Toronto Tempo",
    "year": 2026,
    "coach": "Sandy Brondello",
    "wins": 11,
    "losses": 33,
    "secondCoach": null,
    "w2": null,
    "l2": null,
    "code": "TOR"
  }
];
window.WKTW_COTY_BALLOTS = {
  "2025": {
    "total": 72,
    "votes": {
      "Natalie Nakase": 53,
      "Karl Smesko": 15,
      "Becky Hammon": 2,
      "Cheryl Reeve": 2
    },
    "source": "https://www.wnba.com/news/nakase-2025-coty"
  },
  "2026": {
    "total": 74,
    "votes": {
      "Cheryl Reeve": 40,
      "Natalie Nakase": 20,
      "Sydney Johnson": 14
    },
    "source": "https://www.wnba.com/news/reeve-named-2026-coach-of-the-year"
  }
};
