/**
 * Curated English & Tagalog word puzzle seed packs.
 * Each seed defines a base letter wheel and its rich intersecting sub-words,
 * plus extra valid words that count toward the Bonus Jar.
 */

export interface WordPack {
  letters: string;
  words: string[];
}

// Stage 1A (Levels 1-100): 4 to 5-letter English roots (3-5 words per grid)
export const ENGLISH_TIER_1: WordPack[] = [
  { letters: 'STAR', words: ['STAR', 'ARTS', 'RATS', 'TARS', 'ART', 'RAT', 'TAR', 'SAT'] },
  { letters: 'GLOW', words: ['GLOW', 'LOW', 'OWL', 'LOG'] },
  { letters: 'TIME', words: ['TIME', 'ITEM', 'MITE', 'EMIT', 'TIE', 'MET'] },
  { letters: 'WAVE', words: ['WAVE', 'AVE', 'VAW', 'AWE'] },
  { letters: 'NOTE', words: ['NOTE', 'TONE', 'NET', 'ONE', 'TEN', 'TON', 'NOT', 'TOE'] },
  { letters: 'LAMP', words: ['LAMP', 'PALM', 'MAP', 'LAP', 'ALP', 'AMP', 'PAL'] },
  { letters: 'WIND', words: ['WIND', 'WIN', 'DIN'] },
  { letters: 'GOLD', words: ['GOLD', 'OLD', 'LOG', 'GOD', 'DOG'] },
  { letters: 'LAKE', words: ['LAKE', 'LEAK', 'KALE', 'ALE', 'ELK'] },
  { letters: 'MOON', words: ['MOON', 'MONO', 'NOON', 'MOO'] },
  { letters: 'FIRE', words: ['FIRE', 'RIFE', 'FIR', 'IRE', 'REF'] },
  { letters: 'RAIN', words: ['RAIN', 'IRAN', 'AIR', 'RAN'] },
  { letters: 'DAWN', words: ['DAWN', 'WAND', 'AND', 'WAD', 'WAN'] },
  { letters: 'ROSE', words: ['ROSE', 'SORE', 'ORES', 'ROE', 'ORE', 'ERS'] },
  { letters: 'SONG', words: ['SONG', 'SON', 'NOG'] },
  { letters: 'HOME', words: ['HOME', 'HOE', 'HEM', 'OHM'] },
  { letters: 'LIGHT', words: ['LIGHT', 'GILT', 'HILT', 'HIT', 'LIT', 'GIT'] },
  { letters: 'DREAM', words: ['DREAM', 'READ', 'DARE', 'DEAR', 'MADE', 'MARE', 'REAM', 'ARM', 'ARE', 'EAR', 'ERA', 'DAM', 'MAD', 'MAR', 'RAM', 'RED'] },
  { letters: 'HEART', words: ['HEART', 'EARTH', 'HATER', 'HEAR', 'HEAT', 'HARE', 'HATE', 'RATE', 'TEAR', 'ART', 'ATE', 'EAR', 'EAT', 'ERA', 'HAT', 'HER', 'RAT', 'TAR', 'TEA', 'THE'] },
  { letters: 'WATER', words: ['WATER', 'RATE', 'TEAR', 'WARE', 'WART', 'WEAR', 'ARE', 'ART', 'ATE', 'AWE', 'EAR', 'EAT', 'ERA', 'RAT', 'RAW', 'TAR', 'TEA', 'WAR', 'WET'] },
  { letters: 'STONE', words: ['STONE', 'NOTES', 'TONES', 'NEST', 'NOSE', 'NOTE', 'ONES', 'SENT', 'SNOT', 'TONE', 'TONS', 'NET', 'NOT', 'ONE', 'SET', 'SON', 'TEN', 'TOE', 'TON'] },
  { letters: 'FLAME', words: ['FLAME', 'FAME', 'FLEA', 'LAME', 'LEAF', 'MALE', 'MEAL', 'ALE', 'ELF', 'ELM', 'LAM'] },
  { letters: 'SHINE', words: ['SHINE', 'HENS', 'HINE', 'SHIN', 'SINE', 'HEN', 'HIS', 'INS', 'SHE', 'SIN'] },
  { letters: 'PEACE', words: ['PEACE', 'CAPE', 'PACE', 'ACE', 'APE', 'CAP', 'PEA'] },
  { letters: 'SMILE', words: ['SMILE', 'LIMES', 'MILES', 'SLIME', 'ISLE', 'LIES', 'LIME', 'MILE', 'SEMI', 'SLIM', 'ELM', 'LEI', 'LIE', 'MIL'] },
  { letters: 'CLOUD', words: ['CLOUD', 'COULD', 'CLOD', 'COLD', 'LOUD', 'COD', 'CUD', 'DOC', 'DUO', 'OLD'] },
  { letters: 'BLOOM', words: ['BLOOM', 'BOOM', 'LOOM', 'BLOB', 'LOB', 'MOB', 'MOO'] },
  { letters: 'RIVER', words: ['RIVER', 'RIVE', 'ERR', 'IRE', 'REV', 'VIE'] },
  { letters: 'TRAIL', words: ['TRAIL', 'TRIAL', 'LAIR', 'LIAR', 'RAIL', 'TAIL', 'AIR', 'ALT', 'ART', 'LIT', 'RAT', 'TAR'] },
  { letters: 'PEARL', words: ['PEARL', 'LEAP', 'PALE', 'PARE', 'PEAL', 'PEAR', 'PLEA', 'REAL', 'REAP', 'ALE', 'APE', 'ARE', 'EAR', 'ERA', 'LAP', 'PAL', 'PAR', 'PEA', 'PER', 'RAP', 'REP'] },
  { letters: 'OCEAN', words: ['OCEAN', 'CANOE', 'ACNE', 'CANE', 'CONE', 'ONCE', 'ACE', 'CAN', 'CON', 'EON', 'ONE'] },
  { letters: 'SPARK', words: ['SPARK', 'PARKS', 'ARKS', 'PARK', 'RAPS', 'SPAR', 'ARK', 'ASK', 'PAR', 'RAP', 'SAP', 'SPA'] },
  { letters: 'MAGIC', words: ['MAGIC', 'MAGI', 'AIM', 'CAM', 'GAM', 'MAC'] },
  { letters: 'CROWN', words: ['CROWN', 'CORN', 'CROW', 'WORN', 'CON', 'COW', 'NOR', 'NOW', 'OWN', 'ROW', 'WON'] },
  { letters: 'SWEET', words: ['SWEET', 'STEW', 'TEES', 'WEST', 'WETS', 'EWE', 'SEE', 'SET', 'SEW', 'TEE', 'WEE', 'WET'] },
  { letters: 'NIGHT', words: ['NIGHT', 'THING', 'HINT', 'NIGH', 'THIN', 'GIN', 'GIT', 'HIN', 'HIT', 'TIN'] },
  { letters: 'BRAVE', words: ['BRAVE', 'BARE', 'BEAR', 'RAVE', 'VERB', 'ARE', 'AVE', 'BAR', 'BRA', 'EAR', 'ERA', 'REV'] },
  { letters: 'GRACE', words: ['GRACE', 'CAGE', 'CARE', 'CRAG', 'GEAR', 'RACE', 'RAGE', 'ACE', 'AGE', 'ARC', 'ARE', 'CAR', 'EAR', 'ERA', 'RAG'] },
  { letters: 'QUIET', words: ['QUIET', 'QUITE', 'QUIT', 'TIE'] },
  { letters: 'PLANT', words: ['PLANT', 'PANT', 'PLAN', 'PLAT', 'ALP', 'ANT', 'APT', 'LAP', 'NAP', 'PAL', 'PAN', 'PAT', 'TAN', 'TAP'] },
];

// Stage 1B (Levels 101-500): 6-letter English roots (6-9 intersecting words per grid)
export const ENGLISH_TIER_2: WordPack[] = [
  {
    letters: 'GARDEN',
    words: ['GARDEN', 'DANGER', 'GANDER', 'RANGED', 'ANGER', 'GRADE', 'GRAND', 'RANGE', 'AGED', 'DARE', 'DEAR', 'DRAG', 'EARN', 'GEAR', 'NEAR', 'RAGE', 'RANG', 'READ', 'REND', 'AGE', 'AND', 'ARE', 'DEN', 'EAR', 'END', 'ERA', 'RAD', 'RAG', 'RAN', 'RED'],
  },
  {
    letters: 'SILVER',
    words: ['SILVER', 'LIVERS', 'SLIVER', 'LIVER', 'LIVES', 'VEILS', 'EVIL', 'ISLE', 'LIES', 'LIVE', 'RISE', 'RIVE', 'SIRE', 'VEIL', 'VILE', 'IRE', 'LEI', 'LIE', 'REV', 'SIR', 'VIE'],
  },
  {
    letters: 'CASTLE',
    words: ['CASTLE', 'CLEATS', 'CASTE', 'CLEAT', 'LEAST', 'SCALE', 'SLATE', 'STALE', 'STEAL', 'TALES', 'ACTS', 'ALES', 'CASE', 'CAST', 'CATS', 'EAST', 'EATS', 'LACE', 'LAST', 'LATE', 'SALE', 'SALT', 'SEAL', 'SEAT', 'SLAT', 'TALE', 'TEAL', 'ACE', 'ACT', 'ALE', 'ALT', 'ATE', 'CAT', 'EAT', 'LET', 'SAT', 'SEA', 'SET', 'TEA'],
  },
  {
    letters: 'STREAM',
    words: ['STREAM', 'MASTER', 'TAMERS', 'MARES', 'MATES', 'MEATS', 'RATES', 'SMART', 'STARE', 'STEAM', 'TAMER', 'TEAMS', 'TEARS', 'TERMS', 'ARMS', 'ARTS', 'EARS', 'EAST', 'EATS', 'MARE', 'MARS', 'MART', 'MAST', 'MATE', 'MEAT', 'RAMS', 'RATE', 'RATS', 'REAM', 'REST', 'SAME', 'SEAM', 'SEAT', 'STAR', 'STEM', 'TAME', 'TEAM', 'TEAR', 'TERM', 'TRAM', 'ARE', 'ARM', 'ART', 'ATE', 'EAR', 'EAT', 'ERA', 'MAR', 'MAT', 'MET', 'RAM', 'RAT', 'SAT', 'SEA', 'SET', 'TAR', 'TEA'],
  },
  {
    letters: 'FOREST',
    words: ['FOREST', 'FORTS', 'FROST', 'STORE', 'FORTE', 'FOES', 'FORE', 'FORT', 'FRET', 'ORES', 'REST', 'ROES', 'ROSE', 'ROTE', 'SERF', 'SOFT', 'SORE', 'SORT', 'TOES', 'TORE', 'FOE', 'FOR', 'FRO', 'OFT', 'ORE', 'REF', 'ROE', 'ROT', 'SET', 'TOE'],
  },
  {
    letters: 'PLANET',
    words: ['PLANET', 'PLANT', 'PLATE', 'PLEAT', 'LEAPT', 'PANEL', 'PENAL', 'PETAL', 'PLANE', 'ANTE', 'LANE', 'LATE', 'LEAN', 'LEAP', 'LENT', 'NAPE', 'NEAT', 'PALE', 'PANE', 'PANT', 'PATE', 'PEAL', 'PEAT', 'PELT', 'PLAN', 'PLAT', 'PLEA', 'TALE', 'TAPE', 'TEAL', 'ALE', 'ALP', 'ALT', 'ANT', 'APE', 'APT', 'ATE', 'EAT', 'LAP', 'LET', 'NAP', 'NET', 'PAL', 'PAN', 'PAT', 'PEA', 'PEN', 'PET', 'TAN', 'TAP', 'TEA', 'TEN'],
  },
  {
    letters: 'BRIGHT',
    words: ['BRIGHT', 'BIRTH', 'GIRTH', 'RIGHT', 'GRIT', 'TRIG', 'BIG', 'BIT', 'GIT', 'HIT', 'RIB', 'RIG'],
  },
  {
    letters: 'WONDER',
    words: ['WONDER', 'DOWNER', 'DRONE', 'DROWN', 'ENDOW', 'OWNER', 'ROWED', 'DOER', 'DONE', 'DOWN', 'DREW', 'NERD', 'NODE', 'REDO', 'REND', 'RODE', 'WORD', 'WORE', 'WORN', 'WREN', 'DEN', 'DEW', 'DOE', 'DON', 'END', 'EON', 'NEW', 'NOD', 'NOR', 'NOW', 'ODE', 'ONE', 'ORE', 'OWE', 'OWN', 'RED', 'ROD', 'ROE', 'ROW', 'WED', 'WOE', 'WON'],
  },
  {
    letters: 'GOLDEN',
    words: ['GOLDEN', 'LONGED', 'LODGE', 'OLDEN', 'DOLE', 'DONE', 'DONG', 'GLEN', 'GOLD', 'GONE', 'LEND', 'LODE', 'LONE', 'LONG', 'NODE', 'OGLE', 'DEN', 'DOE', 'DOG', 'DON', 'EGO', 'END', 'EON', 'GEL', 'GOD', 'LED', 'LEG', 'LOG', 'NOD', 'ODE', 'OLD', 'ONE'],
  },
  {
    letters: 'SPRING',
    words: ['SPRING', 'GRINS', 'GRIPS', 'PINGS', 'RINGS', 'SINGS', 'SNIPS', 'SPINS', 'SPRIG', 'GINS', 'GRIN', 'GRIP', 'NIPS', 'PIGS', 'PING', 'PINS', 'RIGS', 'RING', 'RIPS', 'SIGN', 'SING', 'SNIP', 'SPIN', 'GIN', 'NIP', 'PIG', 'PIN', 'RIG', 'RIP', 'SIN', 'SIP', 'SIR'],
  },
  {
    letters: 'WINTER',
    words: ['WINTER', 'TWINE', 'WRITE', 'INERT', 'INTER', 'NEWT', 'REIN', 'RENT', 'RITE', 'TERN', 'TIER', 'TINE', 'TIRE', 'TWIN', 'WEIR', 'WENT', 'WINE', 'WIRE', 'WREN', 'WRIT', 'IRE', 'NET', 'NEW', 'NIT', 'TIN', 'WEN', 'WET', 'WIN', 'WIT'],
  },
  {
    letters: 'CANDLE',
    words: ['CANDLE', 'LANCED', 'CLEAN', 'DANCE', 'ELAN', 'LANCE', 'LADEN', 'ACNE', 'CANE', 'CLAD', 'CLAN', 'DALE', 'DEAL', 'DEAN', 'LACE', 'LADE', 'LAND', 'LANE', 'LEAD', 'LEAN', 'LEND', 'ACE', 'ALE', 'AND', 'CAD', 'CAN', 'DEN', 'END', 'LAD', 'LED'],
  },
  {
    letters: 'ISLAND',
    words: ['ISLAND', 'SNAIL', 'SLAIN', 'LANDS', 'NAILS', 'SAILS', 'SANDS', 'AIDS', 'AILS', 'DAIS', 'DIAL', 'LAID', 'LAIN', 'LAND', 'LIDS', 'NAIL', 'SAID', 'SAIL', 'SAND', 'SLID', 'AID', 'AIL', 'AND', 'DIN', 'LAD', 'LID', 'NIL', 'SAD', 'SIN'],
  },
  {
    letters: 'BRIDGE',
    words: ['BRIDGE', 'BRIDE', 'DIRGE', 'RIDGE', 'BIDE', 'BIER', 'BIRD', 'BRED', 'BRIG', 'DIRE', 'DRIB', 'GIRD', 'GRID', 'RIDE', 'BED', 'BEG', 'BID', 'BIG', 'DEB', 'DIE', 'DIG', 'IRE', 'RED', 'RIB', 'RID', 'RIG'],
  },
  {
    letters: 'MEADOW',
    words: ['MEADOW', 'AWED', 'DAME', 'DEMO', 'DOME', 'MADE', 'MEAD', 'MODE', 'MOWED', 'OWED', 'WADE', 'WAME', 'AWE', 'DAM', 'DEW', 'DOE', 'MAD', 'MAW', 'MEW', 'MOW', 'ODE', 'OWE', 'WAD', 'WED', 'WOE'],
  },
  {
    letters: 'FLOWER',
    words: ['FLOWER', 'FOWLER', 'LOWER', 'ROWEL', 'FLEW', 'FLOE', 'FLOW', 'FORE', 'FOWL', 'LORE', 'ROLE', 'WOLF', 'WORE', 'ELF', 'FEW', 'FOE', 'FOR', 'FRO', 'LOW', 'ORE', 'OWE', 'OWL', 'REF', 'ROE', 'ROW', 'WOE'],
  },
  {
    letters: 'TEMPLE',
    words: ['TEMPLE', 'MEET', 'MELT', 'PEEL', 'PELT', 'TEEM', 'TEMP', 'EEL', 'ELM', 'LEE', 'LET', 'MET', 'PEE', 'PET', 'TEE'],
  },
  {
    letters: 'MARKET',
    words: ['MARKET', 'MAKER', 'MATER', 'TAMER', 'MAKE', 'MARE', 'MARK', 'MART', 'MATE', 'MEAT', 'RAKE', 'RATE', 'REAM', 'TAKE', 'TAME', 'TEAM', 'TEAR', 'TERM', 'TRAM', 'TREK', 'ARE', 'ARK', 'ARM', 'ART', 'ATE', 'EAR', 'EAT', 'ERA', 'MAR', 'MAT', 'MET', 'RAM', 'RAT', 'TAR', 'TEA'],
  },
  {
    letters: 'TRAVEL',
    words: ['TRAVEL', 'ALERT', 'ALTER', 'LATER', 'RAVEL', 'VALET', 'EARL', 'LATE', 'LAVE', 'RATE', 'RAVE', 'REAL', 'TALE', 'TARE', 'TEAL', 'TEAR', 'VALE', 'VEAL', 'ALE', 'ALT', 'ARE', 'ART', 'ATE', 'AVE', 'EAR', 'EAT', 'ERA', 'LET', 'RAT', 'REV', 'TAR', 'TEA', 'VAT', 'VET'],
  },
  {
    letters: 'HARBOR',
    words: ['HARBOR', 'ARBOR', 'BOAR', 'ROAR', 'BAR', 'BOA', 'BRA', 'OAR', 'ORB', 'ROB'],
  },
  {
    letters: 'SHIELD',
    words: ['SHIELD', 'SLIDE', 'SIDLE', 'DELI', 'DISH', 'HELD', 'HIDE', 'IDLE', 'ISLE', 'LIDS', 'LIES', 'SHED', 'SHIN', 'SIDE', 'SLED', 'SLID', 'DIE', 'HIS', 'LED', 'LEI', 'LID', 'LIE', 'SHE'],
  },
  {
    letters: 'BREEZE',
    words: ['BREEZE', 'BEER', 'BREE', 'REEF', 'ZERO', 'BEE', 'ERE', 'ZEE'],
  },
  {
    letters: 'SPIRIT',
    words: ['SPIRIT', 'STRIP', 'TRIPS', 'IRKS', 'PITS', 'RIPS', 'SIPS', 'SITS', 'SPIT', 'STIR', 'TIPS', 'TRIP', 'ITS', 'PIT', 'RIP', 'SIP', 'SIR', 'SIT', 'TIP'],
  },
  {
    letters: 'MELODY',
    words: ['MELODY', 'MODEL', 'MOLDY', 'OLDY', 'DEMO', 'DOLE', 'DOME', 'LODE', 'MODE', 'MOLD', 'MOLE', 'YELD', 'YODE', 'YOLE', 'DOE', 'DYE', 'ELM', 'LED', 'LYE', 'MEL', 'ODE', 'OLD'],
  },
  {
    letters: 'SUNSET',
    words: ['SUNSET', 'TUNES', 'NESTS', 'NUN', 'NEST', 'NETS', 'NUTS', 'SENT', 'SETS', 'STUN', 'SUET', 'SUNS', 'TENS', 'TUNE', 'TUNS', 'USES', 'NET', 'NUT', 'SET', 'SUN', 'TEN', 'TUN', 'USE'],
  },
  {
    letters: 'SILENT',
    words: ['SILENT', 'LISTEN', 'TINSEL', 'ENLIST', 'INLET', 'ISLET', 'LINES', 'LITES', 'STILE', 'TILES', 'ISLE', 'LENS', 'LENT', 'LEST', 'LIES', 'LINE', 'LINT', 'LIST', 'LITE', 'NEST', 'NETS', 'NITS', 'SENT', 'SILT', 'SINE', 'SITE', 'SLIT', 'TENS', 'TIES', 'TILE', 'TINE', 'TINS', 'INS', 'ITS', 'LEI', 'LET', 'LIE', 'LIT', 'NET', 'NIL', 'NIT', 'SET', 'SIN', 'SIT', 'TEN', 'TIE', 'TIN'],
  },
];

// Stage 1C (Levels 501-1,000): 7 to 8-letter English roots (9-14 intersecting words per grid)
export const ENGLISH_TIER_3: WordPack[] = [
  {
    letters: 'LANTERN',
    words: ['LANTERN', 'ANTLER', 'RENTAL', 'LEARNT', 'ALERT', 'ALTER', 'LATER', 'LEARN', 'RENAL', 'EARL', 'EARN', 'LANE', 'LATE', 'LEAN', 'LENT', 'NEAR', 'NEAT', 'RANT', 'RATE', 'REAL', 'RENT', 'TALE', 'TARE', 'TEAL', 'TEAR', 'TERN', 'ALE', 'ALT', 'ANT', 'ARE', 'ART', 'ATE', 'EAR', 'EAT', 'ERA', 'LET', 'NET', 'RAN', 'RAT', 'TAN', 'TAR', 'TEA', 'TEN'],
  },
  {
    letters: 'STARLIGHT',
    words: ['STARLIGHT', 'ALRIGHT', 'RIGHTS', 'SIGHTS', 'SLIGHT', 'STAIRS', 'STRAIT', 'TRAILS', 'TRIALS', 'GIRLS', 'GRITS', 'HAIRS', 'HALTS', 'HILTS', 'LIARS', 'LIGHT', 'RAILS', 'RIGHT', 'SHIRT', 'SIGHT', 'STAIR', 'TAILS', 'TRAIL', 'TRIAL', 'ARTS', 'GIRL', 'GRIT', 'HAIL', 'HAIR', 'HALT', 'HILT', 'HITS', 'LAIR', 'LAST', 'LATH', 'LIAR', 'LIST', 'RAIL', 'RATS', 'SAIL', 'SALT', 'SILT', 'SLAT', 'SLIT', 'STAG', 'STAR', 'STIR', 'TAIL', 'TARS', 'THIS', 'AIR', 'ART', 'ASH', 'GAL', 'GAS', 'GIT', 'HAG', 'HAS', 'HAT', 'HIS', 'HIT', 'ITS', 'LAG', 'LIT', 'RAG', 'RAT', 'RIG', 'SAG', 'SAT', 'SIR', 'SIT', 'TAG', 'TAR'],
  },
  {
    letters: 'RAINBOW',
    words: ['RAINBOW', 'BARON', 'BRAIN', 'BROWN', 'INBORN', 'ROBIN', 'BAIRN', 'BARN', 'BOAR', 'BORN', 'BRAN', 'BROW', 'IRON', 'NOIR', 'RAIN', 'ROAN', 'WAIN', 'WARN', 'WORN', 'AIR', 'AWN', 'BAN', 'BAR', 'BIN', 'BOA', 'BOW', 'BRA', 'ION', 'NAB', 'NIB', 'NOR', 'NOW', 'OAR', 'ORB', 'OWN', 'RAN', 'RAW', 'RIB', 'ROB', 'ROW', 'WAN', 'WAR', 'WIN', 'WON'],
  },
  {
    letters: 'HARMONY',
    words: ['HARMONY', 'MAYOR', 'MANOR', 'MORAY', 'ROMAN', 'ARMY', 'HARM', 'HOAR', 'HORN', 'MANY', 'MARY', 'MOAN', 'MORN', 'MYNA', 'NORM', 'ROAM', 'ROAN', 'YARN', 'ANY', 'ARM', 'HAM', 'HAY', 'HON', 'MAN', 'MAR', 'MAY', 'NAY', 'NOR', 'OAR', 'OHM', 'RAM', 'RAN', 'RAY', 'RYA', 'YAM', 'YON'],
  },
  {
    letters: 'JOURNEY',
    words: ['JOURNEY', 'ENJOY', 'JURY', 'EURO', 'JOEY', 'JUNE', 'YORE', 'YOUR', 'EON', 'JOE', 'JOY', 'NOR', 'ONE', 'ORE', 'OUR', 'ROE', 'RUE', 'RUN', 'URN', 'YEN', 'YON', 'YOU'],
  },
  {
    letters: 'HORIZON',
    words: ['HORIZON', 'RHINO', 'IRON', 'NOIR', 'ZION', 'HON', 'ION', 'NOR', 'ZOO'],
  },
  {
    letters: 'CRYSTAL',
    words: ['CRYSTAL', 'SCARY', 'STRAY', 'SLAT', 'ARTS', 'CARS', 'CART', 'CAST', 'CATS', 'CLAY', 'CYST', 'LACY', 'LAST', 'LATS', 'RATS', 'RAYS', 'SALT', 'SCAR', 'SCAT', 'SLAY', 'STAR', 'STAY', 'TARS', 'TRAY', 'ACT', 'ALT', 'ARC', 'ART', 'CAR', 'CAT', 'CRY', 'LAY', 'RAT', 'RAY', 'RYA', 'SAC', 'SAT', 'SAY', 'SLY', 'STY', 'TAR', 'TRY'],
  },
  {
    letters: 'ORCHARD',
    words: ['ORCHARD', 'CHORD', 'HOARD', 'ROACH', 'ARCH', 'CARD', 'CHAR', 'CORD', 'HARD', 'HOAR', 'ROAD', 'ARC', 'CAD', 'CAR', 'COD', 'DOC', 'HAD', 'OAR', 'RAD', 'ROD'],
  },
  {
    letters: 'FREEDOM',
    words: ['FREEDOM', 'DEFORM', 'FORMED', 'RODEO', 'DEFER', 'ERODE', 'FREED', 'DEEM', 'DEER', 'DEMO', 'DOER', 'DOME', 'DORM', 'FEED', 'FORD', 'FORE', 'FORM', 'FREE', 'FROM', 'MEED', 'MERE', 'MODE', 'MORE', 'REDO', 'REED', 'REEF', 'RODE', 'DEE', 'DOE', 'ERE', 'FED', 'FEE', 'FOE', 'FOR', 'FRO', 'ODE', 'ORE', 'RED', 'REF', 'ROD', 'ROE'],
  },
  {
    letters: 'COMPASS',
    words: ['COMPASS', 'CAMPS', 'COMAS', 'SCAMP', 'SPASM', 'AMPS', 'CAMP', 'CAPS', 'COMA', 'COPS', 'MAPS', 'MASS', 'MOPS', 'PASS', 'SCAM', 'SOAP', 'SOPS', 'SPAM', 'SPAS', 'AMP', 'ASP', 'CAM', 'CAP', 'COP', 'MAC', 'MAP', 'MOP', 'PAM', 'PAS', 'SAP', 'SOP', 'SPA'],
  },
  {
    letters: 'DIAMOND',
    words: ['DIAMOND', 'DOMAIN', 'AMINO', 'DANIO', 'MONAD', 'NOMAD', 'AMID', 'DAMN', 'MIND', 'MOAN', 'MAIN', 'MAID', 'AMID', 'DINO', 'ADD', 'ADO', 'AID', 'AIM', 'AND', 'DAD', 'DAM', 'DID', 'DIM', 'DIN', 'DON', 'ION', 'MAD', 'MAN', 'MID', 'MOD', 'NOD', 'ODD'],
  },
  {
    letters: 'TREASURE',
    words: ['TREASURE', 'AUSTERE', 'ERASER', 'RESTER', 'SEATER', 'TEASER', 'ARREST', 'EASTER', 'REREAD', 'EATER', 'ERASE', 'RATES', 'REUSE', 'STARE', 'STEER', 'TARE', 'TEARS', 'TEASE', 'TERSE', 'TREES', 'ARTS', 'EARS', 'EAST', 'EATS', 'ERAS', 'RATE', 'RATS', 'REAR', 'REST', 'RUSE', 'SEAR', 'SEAT', 'SERE', 'STAR', 'SUER', 'SUET', 'SURE', 'TARS', 'TEAR', 'TREE', 'TRUE', 'USER', 'ARE', 'ART', 'ATE', 'EAR', 'EAT', 'ERA', 'ERE', 'ERR', 'RAT', 'RUE', 'RUT', 'SAT', 'SEA', 'SEE', 'SET', 'SUE', 'TAR', 'TEA', 'TEE', 'USE'],
  },
  {
    letters: 'FESTIVAL',
    words: ['FESTIVAL', 'VALISE', 'VITAL', 'STALE', 'STEAL', 'SLATE', 'LEAST', 'TALES', 'VALET', 'VEILS', 'FILES', 'FLIES', 'ISLET', 'LIVES', 'SALVE', 'SLAVE', 'STAVE', 'VIALS', 'VIEWS', 'ALES', 'EAST', 'EATS', 'EVIL', 'FAIL', 'FAST', 'FATE', 'FEAL', 'FEAT', 'FELT', 'FEST', 'FIAT', 'FILE', 'FIST', 'FITS', 'FLAT', 'FLEA', 'FLIT', 'ISLE', 'LAST', 'LATE', 'LAVE', 'LEAF', 'LEFT', 'LEST', 'LIES', 'LIFE', 'LIFT', 'LIST', 'LITE', 'LIVE', 'SAFE', 'SAIL', 'SALE', 'SALT', 'SAVE', 'SEAL', 'SEAT', 'SELF', 'SIFT', 'SILT', 'SITE', 'SLAT', 'SLIT', 'TAIL', 'TALE', 'TEAL', 'TIES', 'TILE', 'VALE', 'VASE', 'VAST', 'VATS', 'VEAL', 'VEIL', 'VEST', 'VETS', 'VIAL', 'VILE', 'VISA', 'VITA', 'AIL', 'ALE', 'ALT', 'ATE', 'AVE', 'EAT', 'ELF', 'FAT', 'FIT', 'ITS', 'LEI', 'LET', 'LIE', 'LIT', 'SAT', 'SEA', 'SET', 'SIT', 'TEA', 'TIE', 'VAT', 'VET', 'VIA', 'VIE'],
  },
  {
    letters: 'MOUNTAIN',
    words: ['MOUNTAIN', 'AMOUNT', 'NATION', 'MANNA', 'MINT', 'MOAN', 'MOAT', 'MAIN', 'MANT', 'MINT', 'MOUT', 'NAAN', 'NOUN', 'OMIT', 'TONI', 'TUNA', 'UNIT', 'UNTO', 'AIM', 'ANT', 'INN', 'ION', 'MAN', 'MAT', 'MOT', 'NUN', 'NUT', 'OAT', 'OUT', 'TAN', 'TIN', 'TON', 'TUN'],
  },
  {
    letters: 'SUNLIGHT',
    words: ['SUNLIGHT', 'INSULT', 'LIGHTS', 'SLIGHT', 'THING', 'GILT', 'GIST', 'GLUT', 'GUSH', 'GUST', 'GUTS', 'HILT', 'HINT', 'HITS', 'HUGS', 'HUNG', 'HUNT', 'HUTS', 'LINT', 'LIST', 'LUGS', 'LUNG', 'LUSH', 'LUST', 'NIGH', 'NITS', 'SHIN', 'SHUT', 'SIGH', 'SIGN', 'SILT', 'SING', 'SLIT', 'SLUG', 'SLUT', 'SNUG', 'STUN', 'SUIT', 'SUNG', 'THIN', 'THIS', 'THUG', 'THUS', 'TINS', 'TUGS', 'TUNS', 'UNIT', 'GIN', 'GIT', 'GNU', 'GUN', 'GUT', 'HIN', 'HIS', 'HIT', 'HUG', 'HUT', 'INS', 'ITS', 'LIT', 'LUG', 'NIL', 'NIT', 'NUT', 'SIN', 'SIT', 'SUN', 'TIN', 'TUG', 'TUN'],
  },
  {
    letters: 'FOUNTAIN',
    words: ['FOUNTAIN', 'NATION', 'FAINT', 'FOUNT', 'UNFIT', 'AUNT', 'FAUN', 'FIAT', 'FONT', 'INFO', 'IOTA', 'NAIF', 'NOUN', 'TOFU', 'TUNA', 'UNIT', 'UNTO', 'AFT', 'ANT', 'FAN', 'FAT', 'FIN', 'FIT', 'FUN', 'INN', 'ION', 'NIT', 'NOT', 'NUN', 'NUT', 'OAF', 'OAT', 'OFT', 'OUT', 'TAN', 'TIN', 'TON', 'TUN'],
  },
  {
    letters: 'SANCTUARY',
    words: ['SANCTUARY', 'AUNTS', 'CANTS', 'CARTS', 'CASTS', 'CRAZY', 'NASTY', 'RANTS', 'RUNTS', 'RUSTY', 'SCANT', 'SCARY', 'STRAY', 'TUNAS', 'TURNS', 'YARNS', 'ANTS', 'ARTS', 'AUNT', 'CANS', 'CANT', 'CARS', 'CART', 'CAST', 'CATS', 'CRUS', 'CURS', 'CURT', 'CUTS', 'CYAN', 'CYST', 'NARY', 'NUTS', 'RANT', 'RATS', 'RAYS', 'RUNS', 'RUNT', 'RUST', 'RUTS', 'SCAR', 'SCAT', 'STAR', 'STAY', 'STUN', 'SYNC', 'TANS', 'TARS', 'TRAY', 'TUNA', 'TUNS', 'TURN', 'URNS', 'YARN', 'ACT', 'ANT', 'ANY', 'ARC', 'ART', 'CAN', 'CAR', 'CAT', 'CRY', 'CUR', 'CUT', 'NAY', 'NUT', 'RAN', 'RAT', 'RAY', 'RUN', 'RUT', 'RYA', 'SAC', 'SAT', 'SAY', 'STY', 'SUN', 'TAN', 'TAR', 'TRY', 'TUN', 'URN'],
  },
  {
    letters: 'BLOSSOM',
    words: ['BLOSSOM', 'BLOOMS', 'BOSOMS', 'BLOOM', 'BOSOM', 'LOOMS', 'SLOBS', 'BOBS', 'BOLO', 'BOOM', 'LOBS', 'LOOM', 'LOSS', 'MOBS', 'MOOS', 'MOSS', 'SLOB', 'SOBS', 'SOLO', 'BOB', 'LOB', 'MOB', 'MOO', 'SOB', 'SOL'],
  },
];

// Stage 2 (Levels 1,001 to 2,000+): Rich Authentic Tagalog Word Packs
export const TAGALOG_PACKS: WordPack[] = [
  {
    letters: 'MAHAL',
    words: ['MAHAL', 'ALAM', 'HAMA', 'LAMA', 'AMA', 'ALA'],
  },
  {
    letters: 'BUHAY',
    words: ['BUHAY', 'BAHAY', 'BUHA', 'HAY', 'BAYA', 'UHA'],
  },
  {
    letters: 'LANGIT',
    words: ['LANGIT', 'GALIT', 'INGAT', 'LANI', 'TALI', 'LAGI', 'GINT', 'ALIT', 'NITA', 'ANG', 'INA', 'ITA', 'GIT', 'TIN'],
  },
  {
    letters: 'BITUIN',
    words: ['BITUIN', 'BINTI', 'BUNI', 'INIT', 'UNIT', 'BITI', 'TIN', 'BUI'],
  },
  {
    letters: 'PAGIBIG',
    words: ['PAGIBIG', 'IBIG', 'BIGA', 'GABI', 'PAGI', 'BAGA', 'IBA', 'BIP', 'ABI'],
  },
  {
    letters: 'PANGARAP',
    words: ['PANGARAP', 'PARANG', 'ARAP', 'PARA', 'PANA', 'RAPA', 'ANGA', 'GAPA', 'NAGA', 'PANGA', 'ANG', 'APA', 'ARA', 'PAA'],
  },
  {
    letters: 'KALAYAAN',
    words: ['KALAYAAN', 'KALAYA', 'LAYA', 'ALAY', 'YAYA', 'KAYA', 'AKAL', 'LAKA', 'NAAY', 'ANAK', 'KALA', 'ALA', 'AYA', 'NAY'],
  },
  {
    letters: 'LIWANAG',
    words: ['LIWANAG', 'WALANG', 'WALA', 'LAGI', 'GALA', 'NAGA', 'WAGI', 'ALAG', 'GILI', 'AWAN', 'ANG', 'ALA', 'INA'],
  },
  {
    letters: 'TAHANAN',
    words: ['TAHANAN', 'TAHAN', 'HANA', 'NATA', 'TANA', 'ANTA', 'HAHA', 'NAHA', 'ANA', 'ATA', 'NAA'],
  },
  {
    letters: 'KAIBIGAN',
    words: ['KAIBIGAN', 'IBIGAN', 'BIGAN', 'GABI', 'IBIG', 'BAGA', 'KAIN', 'ANAK', 'BINA', 'NAGA', 'KABA', 'BIKA', 'IBA', 'INA', 'ANG'],
  },
  {
    letters: 'MASAYA',
    words: ['MASAYA', 'SAYA', 'SAMA', 'MAYA', 'YAYA', 'ASAM', 'MASA', 'AMA', 'AYA', 'ASA'],
  },
  {
    letters: 'MAGANDA',
    words: ['MAGANDA', 'GANDA', 'DAMA', 'GANA', 'MAGA', 'NAGA', 'DAGA', 'MANA', 'ANDA', 'GAMA', 'AMA', 'ANG', 'DANA'],
  },
  {
    letters: 'TADHANA',
    words: ['TADHANA', 'HANDA', 'TANDA', 'DANA', 'HANA', 'NATA', 'TANA', 'DATA', 'HATA', 'ADA', 'ANA', 'ATA'],
  },
  {
    letters: 'PUSOAN',
    words: ['PUSO', 'PUNO', 'PUSA', 'SOPA', 'UNOS', 'APOS', 'PASO', 'ASNO', 'SANO', 'ANO', 'USO', 'PAO'],
  },
  {
    letters: 'SALAMAT',
    words: ['SALAMAT', 'ALAMAT', 'TAMAS', 'SALAT', 'ALAM', 'SAMA', 'TAMA', 'LASA', 'SALA', 'MASA', 'TALA', 'LATA', 'MATA', 'AMA', 'ALA', 'ASA', 'ATA'],
  },
  {
    letters: 'TAGUMPAY',
    words: ['TAGUMPAY', 'TUMPAY', 'MAPAY', 'GUPIT', 'TAMA', 'PATA', 'YAYA', 'GAMA', 'MATA', 'PUGA', 'ATAY', 'TAYA', 'MAYA', 'AMA', 'APA', 'AYA'],
  },
  {
    letters: 'DAMDAMIN',
    words: ['DAMDAMIN', 'DAMDA', 'DAMA', 'MIND', 'MANA', 'DAMI', 'AMIN', 'NIMA', 'DINA', 'AMA', 'INA', 'DAN'],
  },
  {
    letters: 'BULAKLAK',
    words: ['BULAKLAK', 'BULAK', 'BAKAL', 'AKAL', 'LAKA', 'KALA', 'BULA', 'KUBA', 'LABA', 'BALA', 'LUKA', 'ALA', 'BKA'],
  },
  {
    letters: 'HALAMAN',
    words: ['HALAMAN', 'MAHAL', 'ALAM', 'LAMA', 'MANA', 'HANA', 'MALA', 'HAMA', 'LANA', 'AMA', 'ALA', 'ANA'],
  },
  {
    letters: 'MALINAW',
    words: ['MALINAW', 'LINAW', 'ALAM', 'WALA', 'LIMA', 'MALI', 'WALI', 'MANI', 'LANA', 'AMIN', 'ALIN', 'AMA', 'ALA', 'INA'],
  },
  {
    letters: 'MATAMIS',
    words: ['MATAMIS', 'TAMIS', 'TAMA', 'MATA', 'SAMA', 'MASA', 'ASIM', 'MISA', 'SITA', 'TISA', 'AMIT', 'AMA', 'ASA', 'ATA', 'ISA'],
  },
  {
    letters: 'PAYAPA',
    words: ['PAYAPA', 'PAPA', 'YAYA', 'PAAY', 'APAY', 'APA', 'AYA', 'PAA'],
  },
  {
    letters: 'KARAGATAN',
    words: ['KARAGATAN', 'DAGAT', 'TANGA', 'KARTA', 'GARA', 'TARA', 'KARA', 'NAGA', 'RATA', 'TANA', 'GATA', 'KATA', 'ARAT', 'ANG', 'ARA', 'ATA'],
  },
  {
    letters: 'SINAGAW',
    words: ['SINAG', 'WAGI', 'SINA', 'NAGA', 'SAGA', 'GAWA', 'SAWA', 'AWA', 'ANG', 'INA', 'ISA'],
  },
  {
    letters: 'PANGAKO',
    words: ['PANGAKO', 'PANGA', 'AKO', 'KOPA', 'PANA', 'KAPA', 'NAGA', 'GAPA', 'KANO', 'PAA', 'ANG', 'ANO', 'APA'],
  },
  {
    letters: 'KAHAPON',
    words: ['KAHAPON', 'HAPON', 'KAPA', 'PANA', 'HANA', 'KANO', 'KOPA', 'PAHO', 'NAKA', 'AKO', 'ANO', 'APA'],
  },
  {
    letters: 'BIYAYAAN',
    words: ['BIYAYA', 'BAYAN', 'BAYA', 'YAYA', 'ANAY', 'BINA', 'NABA', 'BANY', 'ANA', 'AYA', 'IBA'],
  },
  {
    letters: 'HANGINAN',
    words: ['HANGIN', 'HINGA', 'NAGA', 'HANA', 'ANGA', 'HINA', 'GINA', 'ANG', 'INA', 'ANA'],
  },
  {
    letters: 'MABANGO',
    words: ['MABANGO', 'BANGO', 'BAGO', 'MAGA', 'GAMA', 'BANA', 'MANO', 'NAGA', 'BONG', 'AMA', 'ANG', 'ANO'],
  },
  {
    letters: 'MASARAP',
    words: ['MASARAP', 'SARAP', 'SAMA', 'MASA', 'PARA', 'RAPA', 'ASAR', 'PASA', 'SAPA', 'RASA', 'AMA', 'APA', 'ARA', 'ASA'],
  },
  {
    letters: 'PANGARAL',
    words: ['PANGARAL', 'ARAL', 'PARANG', 'PARA', 'PANA', 'LARA', 'GAPA', 'GALA', 'LANA', 'NAGA', 'PALA', 'ALAG', 'ALA', 'ANG', 'APA', 'ARA'],
  },
  {
    letters: 'DALAMPAS',
    words: ['DALAS', 'PALAD', 'ALAM', 'DALA', 'SAMA', 'MASA', 'PALA', 'SAPA', 'LASA', 'SALA', 'DAMA', 'PASA', 'AMA', 'ALA', 'APA', 'ASA'],
  },
];

// Build comprehensive validation sets for Bonus Jar word checking
export const ALL_ENGLISH_WORDS: Set<string> = new Set(
  [...ENGLISH_TIER_1, ...ENGLISH_TIER_2, ...ENGLISH_TIER_3].flatMap((p) => p.words)
);

export const ALL_TAGALOG_WORDS: Set<string> = new Set(
  TAGALOG_PACKS.flatMap((p) => p.words)
);
