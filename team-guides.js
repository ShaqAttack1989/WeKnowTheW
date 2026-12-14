const TEAM_GUIDES = {
  'atlanta-dream': {
    established:'2008', arena:'Gateway Center Arena', owner:'Larry Gottesdiener, Renee Montgomery & Suzanne Abair', gm:'Dan Padover', coach:'Karl Smesko',
    intro:'Atlanta · franchise history, honors, culture, current players and the live 2027 season.',
    history:[
      ['2008','The Dream begins','Atlanta entered the WNBA as an expansion franchise and became the league’s home in the Southeast.'],
      ['2009','A cornerstone arrives','No. 1 pick Angel McCoughtry won Rookie of the Year and became the centerpiece of Atlanta’s first great era.'],
      ['2010–13','Three trips to the Finals','The Dream won Eastern Conference titles in 2010, 2011 and 2013.'],
      ['2021','New ownership','Larry Gottesdiener, Renee Montgomery and Suzanne Abair opened a new chapter centered on players, community and growth.'],
      ['2025–26','The Smesko era','Karl Smesko and Dan Padover shape the current contender around Atlanta’s next core.']
    ],
    honors:[['3×','WNBA Finals','Eastern Conference champions in 2010, 2011 and 2013.'],['2','Rookies of the Year','Angel McCoughtry (2009) and Rhyne Howard (2022).'],['2025','Executive of the Year','Dan Padover earned his third league honor.'],['2×','Scoring champion','McCoughtry led the WNBA in scoring twice.']],
    uniforms:[['original','Original Dream blue','The founding light blue remains part of the modern shooting-star identity.'],['city','Atlanta red and black','The 2019 rebrand centered Atlanta’s energy and strength.'],['rebel','Homegrown Rebel','Black and peach connect the team to Georgia and player-led design.']],
    retired:{value:'0',title:'None officially retired',text:'Atlanta has not formally retired a player number.'},
    people:[['OWNERSHIP','Larry Gottesdiener, Renee Montgomery & Suzanne Abair','The ownership group has led the franchise since 2021.'],['BASKETBALL OPERATIONS','Dan Padover','General Manager and Executive Vice President.'],['HEAD COACH','Karl Smesko','Hired in 2024 after his record-setting run at Florida Gulf Coast.'],['HOME COURT','Gateway Center Arena','The primary home in College Park, with selected State Farm Arena dates.']],
    official:'https://www.wnba.com/team/1611661330/atlanta-dream'
  },
  'chicago-sky': {
    established:'2006', arena:'Wintrust Arena', owner:'Michael Alter', gm:'Jeff Pagliocca', coach:'Tyler Marsh',
    intro:'Chicago · the 2021 champions, current players and the live 2027 season.',
    history:[['2006','Chicago joins the W','The Sky debuted as an expansion team and built a permanent WNBA home in Chicago.'],['2014','First Finals run','A young core led Chicago to its first WNBA Finals.'],['2021','Champions at last','Candace Parker’s homecoming helped Courtney Vandersloot, Allie Quigley and the Sky win the franchise’s first title.'],['2025','Legends to the rafters','The Sky retired Candace Parker’s No. 3 and Allie Quigley’s No. 14.']],
    honors:[['1','WNBA championship','The 2021 Sky completed a memorable postseason run.'],['2015','League MVP','Elena Delle Donne won MVP while leading Chicago.'],['2','Retired numbers','Candace Parker No. 3 and Allie Quigley No. 14.'],['2×','Defensive Player of the Year','Sylvia Fowles won the award twice as a member of the Sky.']],
    uniforms:[['original','Sky blue and gold','The original palette tied the franchise name to Chicago’s open sky.'],['city','Chicago flag language','Stars, blue bands and red accents connect uniforms to the city flag.'],['rebel','Black alternate energy','Dark alternates give the bright Sky palette a tougher night-game edge.']],
    retired:{value:'2',title:'No. 3 Candace Parker · No. 14 Allie Quigley',text:'Both franchise icons had their numbers retired in 2025.'},
    people:[['OWNER','Michael Alter','The founding owner of the Chicago Sky.'],['GENERAL MANAGER','Jeff Pagliocca','Leads roster construction and basketball operations.'],['HEAD COACH','Tyler Marsh','Guides the current era from the Sky bench.'],['HOME COURT','Wintrust Arena','Chicago’s home in the South Loop.']],
    official:'https://www.wnba.com/team/1611661329/chicago-sky'
  },
  'connecticut-sun': {
    established:'1999', arena:'Mohegan Sun Arena · final Connecticut season 2026', owner:'Fertitta Entertainment / Tilman J. Fertitta', gm:'Morgan Tuck', coach:'Rachid Meziane',
    intro:'Uncasville · Connecticut completed its final season in 2026. The franchise returns to Houston as the Comets in 2027, with its new red, navy and silver identity revealed October 29, 2026.',
    history:[['1999–2002','The Orlando Miracle','The franchise began in Florida as an expansion team connected to the Orlando Magic.'],['2003','The Sun rises','The Mohegan Tribe purchased and relocated the franchise to Connecticut, creating a landmark model of independent WNBA ownership.'],['2004–05','Immediate contender','Connecticut reached back-to-back WNBA Finals in its first three seasons as the Sun.'],['2019–22','Another Finals era','The Sun returned to the Finals in 2019 and 2022 behind elite defense and versatile frontcourts.'],['2026','Sale, move and new Comets identity','The WNBA and NBA approved the sale from the Mohegan Tribe to Tilman J. Fertitta. Connecticut completed its final season before the franchise returns to Houston as the Comets in 2027. Houston unveiled its new red, navy and silver identity on October 29, 2026. The four-star primary icon honors the original dynasty.']],
    honors:[['4×','WNBA Finals','Finals appearances in 2004, 2005, 2019 and 2022.'],['2021','League MVP','Jonquel Jones earned MVP with Connecticut.'],['5','Sun Legends','Dydek, Whalen, Douglas, Sales and Jonquel Jones are honored in the rafters.'],['0','WNBA titles','Connecticut remains in pursuit of its first championship.']],
    uniforms:[['original','Orange sunburst','Orange and yellow made the Sun instantly recognizable in their first Connecticut era.'],['city','Navy foundation','Deep navy grounds the bright solar palette and Mohegan-inspired visual language.'],['rebel','Tribal and regional storytelling','Special editions connect the team to its ownership, community and New England home.']],
    retired:{value:'0',title:'Sun Legends, not unavailable numbers',text:'Connecticut honors franchise greats in the rafters, but those numbers remain available for current players.'},
    people:[['OWNERSHIP','Fertitta Entertainment / Tilman J. Fertitta','The league approved the sale from the Mohegan Tribe in May 2026; the franchise becomes the Houston Comets in 2027.'],['2027 PRESIDENT OF BASKETBALL OPERATIONS','Jennifer Rizzotti','Rizzotti said she is moving with the franchise and will lead basketball operations in Houston.'],['2026 GENERAL MANAGER','Morgan Tuck','The Sun still list Tuck as general manager for the completed 2026 Connecticut season; Houston has not yet published a full 2027 basketball staff.'],['HEAD COACH','Rachid Meziane','Houston inherits the rights to existing player and coach contracts when the franchise transfers.'],['HOME COURTS','Mohegan Sun Arena → Toyota Center','Connecticut’s home through 2026; Houston begins play at Toyota Center in 2027.']],
    official:'https://www.wnba.com/team/1611661323/connecticut-sun', returnHub:'/houston-comets.html', returnHubLabel:'2027 Houston return hub'
  },
  'houston-comets': {
    established:'1997', arena:'Toyota Center', owner:'Fertitta Entertainment / Tilman J. Fertitta', gm:'To be announced', coach:'To be announced',
    intro:'Houston · the four-time champion returns in 2027 as the Connecticut franchise moves back to Space City under the Comets name.',
    history:[['1997','One of the original eight','Houston joined the WNBA at launch and built the league’s first dynasty.'],['1997–2000','Four straight championships','The Comets won the first four WNBA titles, led by Cynthia Cooper, Sheryl Swoopes, Tina Thompson and head coach Van Chancellor.'],['1999–2026','Orlando to Connecticut','The operating franchise that becomes Houston began as the Orlando Miracle, relocated as the Connecticut Sun in 2003 and completed its final Connecticut season in 2026.'],['2027','The Comets return','The franchise moves to Houston, plays at Toyota Center and carries forward the Comets name and history.']],
    honors:[['4×','WNBA champions','Houston won four consecutive championships from 1997 through 2000.'],['1997–2000','The league’s first dynasty','The Comets captured each of the WNBA’s first four championship series.'],['4 stars','A championship mark','The refreshed Comets primary icon honors the original four-title run.'],['2027','A new Houston chapter','The season schedule, roster and results will update as the Comets return to the floor.']],
    uniforms:[['original','Red, blue and white','The original Comets identity remains one of the league’s most recognizable championship-era looks.'],['city','Four-star Comets return','Houston’s refreshed red, navy and silver identity links the returning name to its title history.'],['rebel','Comet in motion','The primary icon’s upward H and basketball comet point toward the franchise’s next chapter.']],
    retired:{value:'TBA',title:'2027 honor roll',text:'The Houston return begins a new team-page chapter while preserving the original Comets championship history.'},
    people:[['OWNERSHIP','Fertitta Entertainment / Tilman J. Fertitta','Fertitta Entertainment owns and operates the franchise relocating from Connecticut.'],['PRESIDENT OF BASKETBALL OPERATIONS','Jennifer Rizzotti','Rizzotti is moving with the franchise and will continue in a basketball-operations leadership role in Houston.'],['GENERAL MANAGER','To be announced','The 2027 Houston basketball staff will be updated when the team announces its leadership.'],['HEAD COACH','To be announced','The 2027 coaching staff will be added after an official announcement.'],['HOME COURT','Toyota Center','The Comets will play in downtown Houston.']],
    official:'https://www.wnba.com/news/wnba-nba-approve-connecticut-sun-sale', returnHub:'/team.html?team=connecticut-sun', returnHubLabel:'2026 Connecticut Sun stats archive'
  },
  'dallas-wings': {
    established:'1998', arena:'College Park Center', owner:'Bill Cameron', gm:'Curt Miller', coach:'José Fernández',
    intro:'Dallas · one franchise line connecting the Detroit Shock, Tulsa Shock and Wings.',
    history:[['1998–2009','Detroit Shock','The franchise began in Detroit and became a dynasty under Bill Laimbeer.'],['2003–08','Three championships','Detroit won WNBA titles in 2003, 2006 and 2008.'],['2010–15','Tulsa chapter','The Shock relocated to Oklahoma and rebuilt around a new market.'],['2016–','Dallas Wings','The franchise moved to North Texas, adopted the Wings identity and made College Park Center home.']],
    honors:[['3','WNBA championships','Detroit Shock titles in 2003, 2006 and 2008 remain part of the franchise line.'],['2003','Finals MVP','Ruth Riley anchored Detroit’s first championship.'],['2006','Finals MVP','Deanna Nolan led the second title run.'],['2008','Finals MVP','Katie Smith completed the Shock trilogy.']],
    uniforms:[['original','Shock red, blue and black','Detroit’s physical championship era established the franchise’s first visual identity.'],['city','Tulsa black and gold','The Oklahoma chapter shifted into a sharp black-and-gold look.'],['rebel','Wings navy and volt','Dallas uses deep navy, electric green and a winged-horse mark built for motion.']],
    retired:{value:'0',title:'No officially retired Wings numbers',text:'The franchise honors its Detroit, Tulsa and Dallas lineage without a current retired-number list.'},
    people:[['OWNER','Bill Cameron','Leads the Dallas Wings ownership group.'],['GENERAL MANAGER','Curt Miller','Oversees the current roster and long-term build.'],['HEAD COACH','José Fernández','Leads the Wings from the bench.'],['HOME COURT','College Park Center','The team’s Arlington home.']],
    official:'https://www.wnba.com/team/1611661321/dallas-wings'
  },
  'golden-state-valkyries': {
    established:'2025', arena:'Chase Center', owner:'Joe Lacob', gm:'Ohemaa Nyanin', coach:'Natalie Nakase',
    intro:'Bay Area · the league’s record-setting modern expansion franchise.',
    history:[['2023–24','A Bay Area franchise takes shape','Golden State was awarded a WNBA expansion team and built its front office before selecting a roster.'],['2025','Historic debut','The Valkyries won 23 games—the most ever by a WNBA expansion team—and became the first expansion team to reach the playoffs in year one.'],['2026','The Valkyries claim their first title','Golden State finished a historic 4–3 Finals run with a 68–63 Game 7 win over Atlanta, becoming champions in its second season. Natalie Nakase became the first Asian-American coach to win a WNBA title.'],['2027','All-Star host','Chase Center is scheduled to host the 2027 WNBA All-Star Game.']],
    honors:[['2026','First championship','The Valkyries beat Atlanta 68–63 in Game 7 to win the Finals 4–3, in the franchise’s second season.'],['2026','Historic coaching milestone','Natalie Nakase became the first Asian-American coach to win a WNBA title.'],['2025','Coach of the Year','Nakase won in her first season as a head coach.'],['2025','Most Improved Player','Veronica Burton’s leap became a signature inaugural story.'],['1st','Expansion playoff debut','Golden State became the first expansion team to reach the postseason in year one.']],
    uniforms:[['original','Valkyrie violet','A distinctive violet separates the franchise from every other WNBA club.'],['city','Black armor','Black creates the visual foundation for a mythology-inspired identity.'],['rebel','Bay Area movement','Special editions pull from the bridge, fog and energy surrounding Chase Center.']],
    retired:{value:'0',title:'A new history is being written',text:'The Valkyries have not retired a number in their young franchise history.'},
    people:[['OWNER','Joe Lacob','The Warriors co-executive chairman leads the ownership group.'],['GENERAL MANAGER','Ohemaa Nyanin','The first general manager in franchise history.'],['HEAD COACH','Natalie Nakase','First Asian-American coach to win a WNBA title and 2025 Coach of the Year.','/assets/images/natalie-nakase-2026-championship.jpg','Natalie Nakase smiling with the 2026 WNBA championship trophy.'],['HOME COURT','Chase Center','A major home-court advantage on the San Francisco waterfront.']],
    official:'https://www.wnba.com/team/1611661331/golden-state-valkyries'
  },
  'indiana-fever': {
    established:'2000', arena:'Gainbridge Fieldhouse', owner:'Herbert Simon', gm:'Amber Cox · exit report pending', coach:'Stephanie White',
    intro:'Indianapolis · championship history, a new generation and one of the league’s loudest home courts.',
    history:[['2000','The Fever arrive','Indiana joined the WNBA and built its identity in Indianapolis.'],['2002–16','The Catchings era','Tamika Catchings became the defining player in franchise history and one of the greatest two-way players ever.'],['2012','WNBA champions','Indiana defeated Minnesota to win its first championship.'],['2025','Commissioner’s Cup champions','The Fever added their first Commissioner’s Cup title.']],
    honors:[['1','WNBA championship','The 2012 title remains the franchise’s crowning achievement.'],['2025','Commissioner’s Cup','Indiana won the in-season championship.'],['2011','League MVP','Tamika Catchings earned MVP.'],['5×','Defensive Player of the Year','Catchings set the standard for Fever defense.']],
    uniforms:[['original','Navy and red','Indiana’s foundational palette links the Fever to the state’s professional basketball family.'],['city','Gold racing accents','Gold and speed-inspired details nod to Indianapolis racing culture.'],['rebel','Pinstripes and pace','Modern alternates combine basketball tradition with a faster new era.']],
    retired:{value:'1',title:'No. 24 Tamika Catchings',text:'The Fever retired the franchise legend’s number in 2017.'},
    people:[['OWNER','Herbert Simon','The longtime owner of the Fever and Pacers.'],['GENERAL MANAGER','Amber Cox · exit reported','The Athletic reports Indiana plans to part ways with its COO and GM. The Fever has not confirmed the report; no successor has been announced.'],['HEAD COACH','Stephanie White','A former Fever player and championship assistant who returned as head coach.'],['HOME COURT','Gainbridge Fieldhouse','The center of Indiana’s basketball culture.']],
    official:'https://www.wnba.com/team/1611661325/indiana-fever'
  },
  'las-vegas-aces': {
    established:'1997', arena:'Michelob Ultra Arena', owner:'Mark Davis', gm:'Nikki Fargas', coach:'Becky Hammon',
    intro:'Las Vegas · the Starzz-to-Stars lineage and the W’s newest three-title dynasty.',
    history:[['1997–2002','Utah Starzz','The franchise entered the WNBA as one of the original eight.'],['2003–17','San Antonio era','The Silver Stars—later the Stars—reached the 2008 Finals and built the Becky Hammon chapter.'],['2018','Las Vegas Aces','The franchise moved to Nevada and adopted a new identity.'],['2022–25','Three championships','Las Vegas won titles in 2022, 2023 and 2025.']],
    honors:[['3','WNBA championships','Titles in 2022, 2023 and 2025.'],['2022','Commissioner’s Cup','Las Vegas won the in-season crown.'],['5×','League MVP','A’ja Wilson became the first five-time WNBA MVP in 2026.'],['3×','Finals MVP','Chelsea Gray, A’ja Wilson and the 2025 title run define the dynasty.']],
    uniforms:[['original','Utah purple and copper','The Starzz began with a mountain-west palette and star imagery.'],['city','San Antonio silver and black','The Stars era introduced the colors that later fit Las Vegas naturally.'],['rebel','Aces black, red and gold','Playing-card geometry and championship gold define the modern dynasty.']],
    retired:{value:'1',title:'No. 25 Becky Hammon',text:'The franchise retired Hammon’s number in 2016 during the San Antonio era.'},
    people:[['OWNER','Mark Davis','Leads the franchise’s Las Vegas era.'],['PRESIDENT & GENERAL MANAGER','Nikki Fargas','Oversees basketball and business operations for the Aces.'],['HEAD COACH','Becky Hammon','The Hall of Fame guard became a championship head coach.'],['FRANCHISE CENTER','A’ja Wilson','The five-time MVP anchors the Aces’ identity on and off the court.'],['HOME COURT','Michelob Ultra Arena','A championship-era home on the Las Vegas Strip.']],
    official:'https://www.wnba.com/team/1611661319/las-vegas-aces'
  },
  'los-angeles-sparks': {
    established:'1997', arena:'Crypto.com Arena', owner:'Earvin Johnson & Mark Walter', gm:'Ariana Andonian', coach:'Vacant',
    intro:'Los Angeles · an original franchise shaped by superstars, three titles and Hollywood-scale visibility.',
    history:[['1997','An original eight franchise','Los Angeles played in the WNBA’s first season and won the league’s opening game.'],['2001–02','Back-to-back champions','Lisa Leslie, Mwadi Mabika and company made the Sparks the league’s first back-to-back champion.'],['2008–20','The Candace Parker era','Parker arrived as an MVP rookie and extended the franchise’s star lineage.'],['2016','A third championship','Nneka Ogwumike’s shot sealed a dramatic Finals win over Minnesota.'],['2026','Lisa Leslie in bronze','The Sparks unveiled Leslie’s statue at Star Plaza, making her the second WNBA player honored with a statue by her franchise.']],
    honors:[['3','WNBA championships','Titles in 2001, 2002 and 2016.'],['3','Retired numbers','Candace Parker, Lisa Leslie and Penny Toler.'],['3×','League MVP','Lisa Leslie won three MVP awards as a Spark.'],['2008','MVP + Rookie of the Year','Candace Parker won both awards in the same season.']],
    uniforms:[['original','Purple, gold and teal','The founding look mixed Los Angeles basketball tradition with a distinct WNBA-era teal.'],['city','Purple and gold','The modern core palette keeps the Sparks rooted in Los Angeles.'],['rebel','Black and electric accents','Alternates translate Hollywood lights and city energy into a sharper uniform.']],
    retired:{value:'3',title:'No. 3 Candace Parker · No. 9 Lisa Leslie · No. 11 Penny Toler',text:'Three foundational Sparks figures are honored in the rafters.'},
    people:[['OWNERSHIP','Earvin Johnson & Mark Walter','Lead the Sparks ownership group.'],['GENERAL MANAGER','Ariana Andonian','Named Sept. 4, 2026, with oversight of all basketball operations.'],['HEAD COACH SEARCH','Vacant','Los Angeles dismissed Lynne Roberts on Sept. 25, 2026 and is searching for its next head coach.'],['HOME COURT','Crypto.com Arena','The franchise’s downtown Los Angeles stage.']],
    official:'https://www.wnba.com/team/1611661320/los-angeles-sparks'
  },
  'minnesota-lynx': {
    established:'1999', arena:'Target Center', owner:'Marc Lore & Alex Rodriguez', gm:'Cheryl Reeve', coach:'Cheryl Reeve',
    intro:'Minneapolis · four championships and one of the defining dynasties in women’s basketball.',
    history:[['1999','Minnesota joins the W','The Lynx began play as an expansion franchise.'],['2011–17','A four-title dynasty','Minnesota won championships in 2011, 2013, 2015 and 2017.'],['2011–18','The legendary core','Seimone Augustus, Lindsay Whalen, Maya Moore, Rebekkah Brunson and Sylvia Fowles built an era.'],['2024','Commissioner’s Cup champions','The Lynx added the in-season trophy to their collection.']],
    honors:[['4','WNBA championships','Titles in 2011, 2013, 2015 and 2017.'],['5','Retired numbers','Whalen, Moore, Brunson, Augustus and Fowles.'],['2024','Commissioner’s Cup','Minnesota won its first Cup.'],['3×','Finals MVP','Maya Moore, Sylvia Fowles and Seimone Augustus headline the title-era honors.']],
    uniforms:[['original','Blue and silver','The founding palette established a cold-weather, North Star identity.'],['city','Navy and action green','Modern colors sharpen the Lynx mark and connect to Minnesota sports.'],['rebel','First Avenue and city culture','Special editions have celebrated Minneapolis music and community.']],
    retired:{value:'5',title:'No. 13 Whalen · 23 Moore · 32 Brunson · 33 Augustus · 34 Fowles',text:'The championship core lives together in the Target Center rafters.'},
    people:[['OWNERSHIP','Marc Lore & Alex Rodriguez','The controlling owners lead the Lynx, with Rodriguez serving as WNBA governor.'],['PRESIDENT OF BASKETBALL OPERATIONS & HEAD COACH','Cheryl Reeve','The five-time Coach of the Year leads roster strategy and the bench.'],['ASSOCIATE HEAD COACH','Eric Thibault','Part of the current leadership group.'],['HOME COURT','Target Center','The Minneapolis home of the Lynx.']],
    official:'https://www.wnba.com/team/1611661324/minnesota-lynx'
  },
  'new-york-liberty': {
    established:'1997', arena:'Barclays Center', owner:'Joe Tsai & Clara Wu Tsai', gm:'Jonathan Kolb', coach:'Chris DeMarco',
    intro:'New York · an original franchise that completed its long title chase in 2024.',
    history:[['1997','Founding season','The Liberty played in the WNBA’s first game and reached the inaugural Finals.'],['1997–2002','Four Finals appearances','New York became an early league standard-bearer behind Teresa Weatherspoon.'],['2020','Brooklyn home','The franchise moved full-time to Barclays Center under Joe and Clara Wu Tsai.'],['2024','Champions','The Liberty won the first WNBA championship in franchise history.']],
    honors:[['1','WNBA championship','New York captured the 2024 title.'],['2023','Commissioner’s Cup','The Liberty won the in-season championship.'],['4×','Early Finals runs','New York reached the Finals in 1997, 1999, 2000 and 2002.'],['1997','The Shot','Teresa Weatherspoon’s half-court Finals buzzer-beater became league history.']],
    uniforms:[['original','Liberty teal and orange','The founding colors connected to the Statue of Liberty and New York basketball.'],['city','Seafoam and black','The modern palette turns oxidized copper into a signature color.'],['rebel','Equality and city voice','Special uniforms use New York’s platform to center justice and women’s history.']],
    retired:{value:'0',title:'Ring of Honor instead of retired numbers',text:'New York celebrates franchise legends through its Ring of Honor while keeping numbers available.'},
    people:[['OWNERSHIP','Joe Tsai & Clara Wu Tsai','Led the franchise’s move to Brooklyn and championship investment.'],['GENERAL MANAGER','Jonathan Kolb','Built the 2024 championship roster.'],['HEAD COACH','Chris DeMarco','Leads the current Liberty bench.'],['HOME COURT','Barclays Center','The centerpiece of the Liberty’s Brooklyn era.']],
    official:'https://www.wnba.com/team/1611661313/new-york-liberty'
  },
  'phoenix-mercury': {
    established:'1997', arena:'Footprint Center', owner:'Mat Ishbia', gm:'Nick U’Ren', coach:'Nate Tibbetts',
    intro:'Phoenix · an original franchise, three championships and the record-breaking Taurasi era.',
    history:[['1997','An original eight franchise','Phoenix entered the league in the WNBA’s first season.'],['2007–09','Two titles in three years','Diana Taurasi and Cappie Pondexter powered championship runs.'],['2014','A dominant third title','Phoenix produced one of the best seasons in league history.'],['2024–26','The Taurasi transition','The league’s all-time leading scorer retired, and Phoenix raised No. 3 in 2026.']],
    honors:[['3','WNBA championships','Titles in 2007, 2009 and 2014.'],['5','Retired numbers','Taurasi, Timms, Taylor, Gillom and Pettis.'],['10,646','Taurasi points','The WNBA’s all-time scoring benchmark.'],['2009','League MVP','Diana Taurasi won league MVP during Phoenix’s second championship season.']],
    uniforms:[['original','Purple and orange','Desert sunset colors formed one of the WNBA’s founding looks.'],['city','Planet basketball','The Mercury planet-and-ball identity turns the franchise name into motion.'],['rebel','Black desert nights','Dark editions amplify bright orange and purple accents.']],
    retired:{value:'5',title:'No. 3 Taurasi · 7 Timms · 13 Taylor · 22 Gillom · 32 Pettis',text:'Phoenix has one of the league’s largest retired-number collections.'},
    people:[['OWNER','Mat Ishbia','Leads the current Mercury ownership era.'],['GENERAL MANAGER','Nick U’Ren','Oversees basketball operations.'],['HEAD COACH','Nate Tibbetts','Guides the current Mercury team.'],['HOME COURT','Footprint Center','The downtown Phoenix home of the franchise.']],
    official:'https://www.wnba.com/team/1611661317/phoenix-mercury'
  },
  'portland-fire': {
    established:'2026', arena:'Moda Center', owner:'RAJ Sports', gm:'Vanja Černivec', coach:'Alex Sarama',
    intro:'Portland · a new 2026 franchise carrying forward the name of the city’s first WNBA chapter.',
    history:[['2000–02','The first Portland Fire','Portland’s original WNBA team played three seasons before folding with the league’s early contraction.'],['2024–25','The W returns','Portland was awarded a new expansion franchise under RAJ Sports.'],['2026','A new Fire begins','The new franchise revived the Fire name while beginning a separate expansion history at Moda Center.'],['2026–','Building a Northwest rivalry','Portland and Seattle give the league a two-team Pacific Northwest corridor.']],
    honors:[['1st','Expansion season','The current Fire began play in 2026.'],['0','WNBA championships','The new franchise is building its first trophy case.'],['2000–02','City lineage','The original Fire remains an important Portland basketball chapter.'],['NEW','Northwest rivalry','Portland’s return creates a natural series with Seattle.']],
    uniforms:[['original','Original Fire red','The first Portland team used red, black and flame imagery.'],['city','Brown and rose','The new palette connects fire, earth and the Rose City.'],['rebel','Cascadia heat','Special looks can pull from forests, bridges and Pacific Northwest design.']],
    retired:{value:'0',title:'No retired numbers yet',text:'The 2026 expansion franchise is beginning a new honor roll.'},
    people:[['OWNER','RAJ Sports','The Bhathal family-led group brought the WNBA back to Portland.'],['GENERAL MANAGER','Vanja Černivec','The first general manager of the new Fire.'],['HEAD COACH','Alex Sarama','The first head coach of the 2026 franchise.'],['HOME COURT','Moda Center','The Fire’s Portland home.']],
    official:'https://www.wnba.com/team/1611661327/portland-fire'
  },
  'seattle-storm': {
    established:'2000', arena:'Climate Pledge Arena', owner:'Force 10 Hoops', gm:'Talisa Rhea', coach:'Sonia Raman',
    intro:'Seattle · four titles, iconic point guards and an ownership group rooted in women’s sports.',
    history:[['2000','The Storm arrive','Seattle joined the WNBA as an expansion team.'],['2004','First championship','Lauren Jackson, Sue Bird and Betty Lennox delivered the first title.'],['2010–20','Three more crowns','Seattle added championships in 2010, 2018 and 2020.'],['2008','Independent ownership','Force 10 Hoops kept the Storm in Seattle and built a women-led ownership model.'],['2025','Sue Bird in bronze','Bird became the first WNBA player honored with a statue by her franchise, opening a league-history club Lisa Leslie joined in 2026.']],
    honors:[['4','WNBA championships','Titles in 2004, 2010, 2018 and 2020.'],['2021','Commissioner’s Cup','Seattle won the first Cup championship.'],['2','Retired numbers','Sue Bird No. 10 and Lauren Jackson No. 15.'],['3×','League MVP','Lauren Jackson won three MVP awards in Seattle.']],
    uniforms:[['original','Forest green and gold','The founding colors connected the Storm to Seattle and its Sonics basketball lineage.'],['city','Lightning and Space Needle','The modern mark turns the Space Needle into a bolt.'],['rebel','Black and neon','Dark alternates make Seattle’s electric yellow-green pop.']],
    retired:{value:'2',title:'No. 10 Sue Bird · No. 15 Lauren Jackson',text:'Seattle’s foundational championship duo is honored in the rafters.'},
    people:[['OWNERSHIP','Ginny Gilder, Dawn Trudeau & Lisa Brummel','The women-led Force 10 Hoops ownership group.'],['GENERAL MANAGER','Talisa Rhea','Leads current basketball operations.'],['HEAD COACH','Sonia Raman','Guides the current Storm bench.'],['HOME COURT','Climate Pledge Arena','Seattle’s rebuilt home under the Space Needle.']],
    official:'https://www.wnba.com/team/1611661328/seattle-storm'
  },
  'toronto-tempo': {
    established:'2026', arena:'Coca-Cola Coliseum', owner:'Kilmer Sports Ventures', gm:'Monica Wright Rogers', coach:'Sandy Brondello',
    intro:'Toronto · Canada’s first WNBA franchise and a new international chapter for the league.',
    history:[['2024','Toronto awarded a team','The WNBA announced its first franchise outside the United States.'],['2025','Tempo identity revealed','The name centered rhythm, movement and the pace of Toronto.'],['2026','Opening season','Toronto began play at Coca-Cola Coliseum.'],['2026–','A national platform','The Tempo represent Toronto while expanding the league’s reach across Canada.']],
    honors:[['1st','Canadian franchise','Toronto is the first WNBA team based outside the United States.'],['2026','Inaugural season','The first Tempo records and milestones are being written now.'],['0','WNBA championships','The trophy case begins with a clean slate.'],['NEW','International era','Toronto extends the WNBA’s permanent footprint across the border.']],
    uniforms:[['original','Tempo blue','Bright blue establishes movement and a modern Canadian identity.'],['city','Burgundy counterpoint','A deeper red tone gives the palette weight and contrast.'],['rebel','Rhythm in motion','Lines and repetition reinforce the name’s musical and basketball meanings.']],
    retired:{value:'0',title:'No retired numbers yet',text:'Toronto’s franchise history began in 2026.'},
    people:[['OWNER','Kilmer Sports Ventures','The Larry Tanenbaum-led group owns the franchise.'],['GENERAL MANAGER','Monica Wright Rogers','The first general manager in Tempo history.'],['HEAD COACH','Sandy Brondello','The championship coach leads Toronto’s inaugural era.'],['HOME COURT','Coca-Cola Coliseum','The Tempo’s first Toronto home.']],
    official:'https://www.wnba.com/team/1611661332/toronto-tempo'
  },
  'washington-mystics': {
    established:'1998', arena:'CareFirst Arena', owner:'Ted Leonsis', gm:'Jamila Wideman', coach:'Sydney Johnson',
    intro:'Washington, D.C. · a 2019 championship franchise shaped by defense, versatility and capital-city identity.',
    history:[['1998','The Mystics begin','Washington joined the WNBA in the league’s second season.'],['2002','First deep playoff run','Chamique Holdsclaw and the Mystics reached the Eastern Conference Finals.'],['2018','First WNBA Finals','Washington broke through behind Elena Delle Donne.'],['2019','Champions','The Mystics defeated Connecticut in five games to win their first title.']],
    honors:[['1','WNBA championship','Washington won the 2019 title.'],['2019','League MVP','Elena Delle Donne joined the 50-40-90 club and won MVP.'],['2019','Finals MVP','Emma Meesseman became the first reserve to win Finals MVP.'],['2×','Finals appearances','The Mystics reached the championship series in 2018 and 2019.']],
    uniforms:[['original','Blue, black and bronze','The founding Mystics used a mystical, moonlit palette.'],['city','Red, navy and silver','The modern colors connect the franchise to Washington’s basketball family.'],['rebel','Monumental details','Stars, monuments and D.C. geometry shape special editions.']],
    retired:{value:'0',title:'No officially retired Mystics numbers',text:'Washington celebrates its champions and franchise leaders without a current retired-number list.'},
    people:[['OWNER','Ted Leonsis','Leads Monumental Sports & Entertainment.'],['GENERAL MANAGER','Jamila Wideman','Directs the current basketball operation.'],['HEAD COACH','Sydney Johnson','Leads the current Mystics bench.'],['HOME COURT','CareFirst Arena','The intimate home court in Southeast Washington.']],
    official:'https://www.wnba.com/team/1611661322/washington-mystics'
  },
  'cleveland-sirens': {
    established:'2028', arena:'Rocket Arena', owner:'Rock Entertainment Group', gm:'To be announced', coach:'To be announced', expansion:true,
    intro:'Cleveland · the WNBA returns in 2028 with a new franchise, new identity and a familiar basketball city.',
    history:[['1997–2003','Cleveland Rockers','One of the WNBA’s original eight gave Cleveland its first league chapter.'],['2025','Franchise awarded','Cleveland was selected as part of the WNBA’s expansion plan.'],['2026','Sirens identity','The new franchise introduced a Lake Erie-inspired name and visual world.'],['2028','Opening season','The Sirens are scheduled to begin play at Rocket Arena.']],
    honors:[['2028','Inaugural season','Cleveland’s new WNBA chapter tips off in 2028.'],['0','WNBA championships','The Sirens will begin with a clean record book.'],['1997–03','Rockers history','The city’s original WNBA history remains a separate franchise chapter.'],['NEW','Lake Erie identity','The Sirens name draws from water, sound and feminine power.']],
    uniforms:[['original','Rockers light blue','Cleveland’s first WNBA era established a light-blue city connection.'],['city','Sirens lake blue','Two blue tones root the new identity in Lake Erie.'],['rebel','Myth and sound','Waves, movement and the Siren’s call create the new franchise language.']],
    retired:{value:'0',title:'No roster or retired numbers yet',text:'The Sirens will establish their player history beginning in 2028.'},
    people:[['OWNERSHIP','Rock Entertainment Group','The Cavaliers-connected group is building Cleveland’s new WNBA franchise.'],['ARENA','Rocket Arena','The future home of the Sirens.'],['BASKETBALL LEADERSHIP','To be announced','Front-office and coaching appointments will populate here as they become official.'],['EXPANSION WATCH','Road to 2028','Draft, staffing and opening-night milestones connect to Expansion Watch.']],
    official:'https://www.wnba.com/news/wnba-expansion-cleveland-detroit-philadelphia'
  }
};

function teamGuideBySlug(slug=''){return TEAM_GUIDES[slug]||null;}


