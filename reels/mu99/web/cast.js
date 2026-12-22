// ===== Man Utd v Bayern, Champions League final 1999 – look-alike chibis (no crests, no sponsors) =====
Object.assign(KITS, {
  mu: { top: '#d3121f', shorts: '#ffffff', sockCol: '#ffffff', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  bay: { top: '#c4c8ce', yoke: '#7c1631', sleeve: 'short', sleeveCol: '#7c1631', shorts: '#c4c8ce', sockCol: '#c4c8ce', numCol: '#7c1631', shoe: '#141414', collar: '#1d2a52' },
  gkmu: { top: '#36a852', shorts: '#1b1b1f', sockCol: '#1b1b1f', numCol: '#141414', shoe: '#141414', collar: '#1b1b1f', glove: '#f4f4f4', sleeve: 'long' },
  gkbay: { top: '#5b5ec9', yoke: '#2b2d6e', shorts: '#2b2d6e', sockCol: '#5b5ec9', numCol: '#ffffff', shoe: '#141414', collar: '#d3121f', glove: '#f4f4f4', sleeve: 'long' },
  suit: { top: '#1e2330', shorts: '#1e2330', sockCol: '#1e2330', shoe: '#141414', sleeve: 'long', collar: null, tie: '#8a1538', shirt: '#ffffff' },
  coat: { top: '#20242e', shorts: '#20242e', sockCol: '#20242e', shoe: '#141414', sleeve: 'long', collar: '#3a3f4c' },
  track: { top: '#7c1631', shorts: '#c4c8ce', sockCol: '#c4c8ce', shoe: '#141414', sleeve: 'long', sleeveCol: '#7c1631', collar: '#c4c8ce' },
  ref99: { top: '#2f8f4a', shorts: '#141414', sockCol: '#141414', numCol: '#ffffff', shoe: '#141414', collar: '#141414' },
});
const SK = { pale: '#f6dccb', fair: '#f3d6c0', tan: '#d8a47a', olive: '#e2b48c', med: '#b47a52', brown: '#8a5536', dark: '#6b4128', deep: '#5a3420' };
const LIVP = (who, kitId, extra = {}) => Object.assign(kit(kitId), who, extra);
// Manchester United
const SCHMEICHEL = { hair: 'flat', hairCol: '#e0bf78', skin: SK.pale, num: 1, armband: '#ffd23f' };
const GNEVILLE = { hair: 'flat', hairCol: '#2a1a10', skin: SK.fair, num: 2 };
const IRWIN = { hair: 'flat', hairCol: '#6a4a2a', skin: SK.pale, num: 3 };
const JOHNSEN = { hair: 'flat', hairCol: '#d8bb7a', skin: SK.pale, num: 5 };
const STAM = { hair: 'none', skin: SK.fair, num: 6 };
const BECKHAM = { hair: 'swept', hairCol: '#c8a060', skin: SK.fair, num: 7 };
const BUTT = { hair: 'buzz', hairCol: '#3a2614', skin: SK.fair, num: 8 };
const COLE = { hair: 'buzz', hairCol: '#120c08', skin: SK.dark, num: 9 };
const SHERINGHAM = { hair: 'flat', hairCol: '#5a3a1e', skin: SK.pale, num: 10 };
const GIGGS = { hair: 'curly', hairCol: '#1c120a', skin: SK.olive, num: 11 };
const BLOMQVIST = { hair: 'flat', hairCol: '#a07840', skin: SK.pale, num: 15 };
const KEANE = { hair: 'flat', hairCol: '#2a1a10', skin: SK.fair, stubble: 'rgba(40,25,15,0.55)', num: 16 };
const SCHOLES = { hair: 'buzz', hairCol: '#c0612a', skin: SK.pale, num: 18 };
const YORKE = { hair: 'buzz', hairCol: '#120c08', skin: SK.dark, num: 19 };
const SOLSKJAER = { hair: 'swept', hairCol: '#d8b36a', skin: SK.pale, num: 20 };
const FERGIE = { hair: 'flat', hairCol: '#d6d6d6', skin: '#f2c8b4', num: null };
const BUSBY = { hair: 'swept', hairCol: '#e8e8e8', skin: SK.pale, num: null };
// Bayern
const KAHN = { hair: 'spiky', hairCol: '#e2c472', skin: SK.fair, num: 1 };
const BABBEL = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, num: 2 };
const KUFFOUR = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 4 };
const SCHOLL = { hair: 'curly', hairCol: '#3a2614', skin: SK.fair, num: 7 };
const MATTHAUS = { hair: 'flat', hairCol: '#8a6a4a', skin: SK.tan, num: 10 };
const EFFENBERG = { hair: 'blond', hairCol: '#e8cf8a', skin: SK.fair, num: 11, armband: '#ffffff' };
const BASLER = { hair: 'flat', hairCol: '#7a5a34', skin: SK.fair, stubble: 'rgba(90,60,30,0.5)', num: 14 };
const JEREMIES = { hair: 'buzz', hairCol: '#3a2614', skin: SK.fair, num: 16 };
const TARNAT = { hair: 'flat', hairCol: '#2a1a10', skin: SK.fair, num: 18 };
const JANCKER = { hair: 'none', skin: SK.fair, num: 19 };
const ZICKLER = { hair: 'flat', hairCol: '#8a6a4a', skin: SK.fair, num: 21 };
const LINKE = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, num: 25 };
const JOHANSSON = { hair: 'swept', hairCol: '#e6e6e6', skin: SK.pale, glasses: true, num: null };
const MU = (who, extra) => LIVP(who, 'mu', extra), BAY = (who, extra) => LIVP(who, 'bay', extra);
const GK_S = extra => LIVP(SCHMEICHEL, 'gkmu', extra), GK_K = extra => LIVP(KAHN, 'gkbay', extra);
