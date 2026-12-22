// ===== Barcelona v Liverpool 2019 cast (look-alike chibis) =====
Object.assign(KITS, {
  liv: { top: '#c8102e', shorts: '#c8102e', sockCol: '#c8102e', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  livaway: { top: '#8e959e', shorts: '#8e959e', sockCol: '#8e959e', numCol: '#c8102e', shoe: '#141414', collar: '#c8102e' },
  barh: { top: '#a50044', stripes: '#1d3f9a', shorts: '#1d3f9a', sockCol: '#1d3f9a', numCol: '#f2c230', shoe: '#141414', collar: '#f2c230' },
  bara: { top: '#ff7a1a', shorts: '#ff7a1a', sockCol: '#ff7a1a', numCol: '#1d2440', shoe: '#141414', collar: '#1d2440' },
  gkpink: { top: '#f06aa8', shorts: '#f06aa8', sockCol: '#f06aa8', numCol: '#1d2440', shoe: '#141414', collar: '#1d2440', glove: '#f4f4f4' },
  gkalloy: { top: '#b9bec6', shorts: '#b9bec6', sockCol: '#b9bec6', numCol: '#c8102e', shoe: '#141414', collar: '#c8102e', glove: '#f4f4f4' },
  gkbar: { top: '#2a2f3a', shorts: '#2a2f3a', sockCol: '#2a2f3a', numCol: '#f2c230', shoe: '#141414', collar: '#f2c230', glove: '#f4f4f4' },
  klopp: { top: '#1c1c22', shorts: '#1c1c22', shoe: '#141414', sleeve: 'long', collar: null },
  tee: { top: '#141418', shorts: '#2a3550', shoe: '#f4f4f4', collar: null, num: null },
  ballboy: { top: '#2a3550', shorts: '#2a3550', sockCol: '#2a3550', shoe: '#f4f4f4', collar: '#c8102e', sleeve: 'long' },
});
const SK = { pale: '#f6dccb', fair: '#f3d6c0', tan: '#d8a47a', olive: '#e2b48c', med: '#b47a52', brown: '#8a5536', dark: '#6b4128', deep: '#5a3420' };
const MESSI = { hair: 'slick', hairCol: '#5a3a1e', skin: SK.fair, beard: 'short', beardCol: '#5a3a1e', num: 10 };
const SUAREZ = { hair: 'flat', hairCol: '#2a1a10', skin: SK.olive, stubble: 'rgba(40,25,15,0.6)', num: 9 };
const TERST = { hair: 'blond', hairCol: '#d9b860', skin: SK.fair, num: 1 };
const ORIGI = { hair: 'buzz', hairCol: '#120c08', skin: SK.dark, beard: 'thin', beardCol: '#120c08', num: 27 };
const WIJNAL = { hair: 'curly', hairCol: '#120c08', skin: SK.brown, beard: 'short', beardCol: '#120c08', num: 5 };
const TRENT = { hair: 'curly', hairCol: '#3a2414', skin: SK.fair, num: 66 };
const SALAH = { hair: 'mane', hairCol: '#1c140e', skin: SK.tan, beard: 'short', beardCol: '#1c140e', num: 11 };
const FIRMINO = { hair: 'flat', hairCol: '#141414', skin: SK.med, beard: 'thin', beardCol: '#141414', num: 9 };
const ROBBO = { hair: 'flat', hairCol: '#4a2a14', skin: SK.pale, stubble: 'rgba(90,50,20,0.5)', num: 26 };
const KLOPP = { hair: 'flat', hairCol: '#c9a660', skin: SK.fair, glasses: true, beard: 'short', beardCol: '#a8865a', cap: '#1c1c22' };
const ALISSON = { hair: 'slick', hairCol: '#3a2614', skin: SK.olive, beard: 'short', beardCol: '#3a2614', num: 13 };
const HENDO = { hair: 'flat', hairCol: '#7a5230', skin: SK.pale, stubble: 'rgba(110,70,30,0.5)', num: 14, armband: '#ffd23f' };
const LIVP = (who, kitId = 'liv', extra = {}) => Object.assign(kit(kitId), who, extra);
const GEN = [['flat', '#2a1a10', SK.fair], ['curly', '#120c08', SK.med], ['flat', '#a07840', SK.pale], ['buzz', '#120c08', SK.dark], ['slick', '#1a120c', SK.olive]];
const genLook = (kitId, i, extra) => Object.assign(kit(kitId), { hair: GEN[i % 5][0], hairCol: GEN[i % 5][1], skin: GEN[i % 5][2], num: [3, 4, 8, 18, 20, 21, 5, 6][i % 8] }, extra);
// supporting cast for the real build-ups
const VVD = { hair: 'buzz', hairCol: '#120c08', skin: SK.brown, beard: 'short', beardCol: '#120c08', num: 4 };
const MATIP = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 32 };
const MANE = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, beard: 'thin', beardCol: '#120c08', num: 10 };
const SHAQIRI = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 23 };
const ALBA = { hair: 'slick', hairCol: '#2a1a10', skin: SK.olive, beard: 'short', beardCol: '#2a1a10', num: 18 };
const PIQUE = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, beard: 'short', beardCol: '#3a2614', num: 3 };
const LENGLET = { hair: 'slick', hairCol: '#1a120c', skin: SK.fair, stubble: 'rgba(40,25,15,0.5)', num: 15 };
const BUSQ = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, beard: 'thin', beardCol: '#1a120c', num: 5 };
const SERGI = { hair: 'slick', hairCol: '#2a1a10', skin: SK.olive, num: 20 };
const VIDAL = { hair: 'buzz', hairCol: '#120c08', skin: SK.tan, beard: 'short', beardCol: '#120c08', num: 22 };
const COUTINHO = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, num: 7 };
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
// ---------- 2017: Barcelona v PSG ----------
Object.assign(KITS, {
  psg17: { top: '#f4f4f4', shorts: '#f4f4f4', sockCol: '#f4f4f4', numCol: '#141414', shoe: '#141414', collar: '#141414', sleeveCol: '#e9e9e9' },
  gkts17: { top: '#f0905a', shorts: '#f0905a', sockCol: '#f0905a', numCol: '#1d2440', shoe: '#141414', collar: '#1d2440', glove: '#f4f4f4', sleeve: 'long' },
  gktrapp: { top: '#1f9a72', shorts: '#1f9a72', sockCol: '#1f9a72', numCol: '#ffffff', shoe: '#141414', collar: '#0f5a42', glove: '#f4f4f4', sleeve: 'long' },
  // 2005: Milan v Liverpool
  liv05: { top: '#d01a25', shorts: '#d01a25', sockCol: '#d01a25', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff', yoke: null },
  mil05: { top: '#f6f6f6', shorts: '#f6f6f6', sockCol: '#f6f6f6', numCol: '#c8102e', shoe: '#141414', collar: '#c8102e', sleeveCol: '#f6f6f6' },
  gkdudek: { top: '#3a3646', shorts: '#1e1e24', sockCol: '#4a3c5c', numCol: '#ffffff', shoe: '#141414', collar: '#1e1e24', glove: '#f4f4f4', sleeve: 'long' },
  gkdida: { top: '#2f9a4a', shorts: '#2f9a4a', sockCol: '#2f9a4a', numCol: '#141414', shoe: '#141414', collar: '#141414', glove: '#f4f4f4', sleeve: 'long' },
  suitB: { top: '#22262f', shorts: '#22262f', sockCol: '#22262f', shoe: '#141414', sleeve: 'long', collar: null, tie: '#c8102e', shirt: '#ffffff' },
});
const NEYMAR = { hair: 'slick', hairCol: '#2a1a10', skin: SK.tan, beard: 'thin', beardCol: '#2a1a10', num: 11 };
const INIESTA = { hair: 'none', skin: SK.pale, num: 8, armband: '#ffd23f' };
const RAKITIC = { hair: 'slick', hairCol: '#d6b46a', skin: SK.fair, num: 4 };
const MASCH = { hair: 'buzz', hairCol: '#2a1a10', skin: SK.olive, num: 14 };
const UMTITI = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 23 };
const RAFINHA = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, num: 12 };
const CAVANI = { hair: 'long', hairCol: '#2a1a10', skin: SK.olive, beard: 'short', beardCol: '#2a1a10', num: 9 };
const KURZAWA = { hair: 'buzz', hairCol: '#1a120c', skin: SK.med, num: 20 };
const MARQUINHOS = { hair: 'buzz', hairCol: '#1a120c', skin: SK.tan, num: 5 };
const MEUNIER = { hair: 'flat', hairCol: '#c8a060', skin: SK.pale, beard: 'short', beardCol: '#a07840', num: 12 };
const TSILVA = { hair: 'buzz', hairCol: '#1a120c', skin: SK.med, num: 2, armband: '#ffd23f' };
const VERRATTI = { hair: 'curly', hairCol: '#2a1a10', skin: SK.fair, num: 6 };
const DIMARIA = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, num: 11 };
const DRAXLER = { hair: 'slick', hairCol: '#3a2614', skin: SK.fair, num: 23 };
const MATUIDI = { hair: 'none', skin: SK.deep, num: 14 };
const TRAPP = { hair: 'flat', hairCol: '#5a3a1e', skin: SK.fair, beard: 'short', beardCol: '#5a3a1e', num: 16 };
const LUISENRIQUE = { hair: 'buzz', hairCol: '#3a2a1a', skin: SK.tan, beard: 'short', beardCol: '#5a4a3a' };
const DEMBELE = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 11 };
// 2005
const GERRARD = { hair: 'flat', hairCol: '#5a3a1e', skin: SK.pale, num: 8, armband: '#ffd23f' };
const CARRA = { hair: 'flat', hairCol: '#2a1a10', skin: SK.pale, num: 23 };
const DUDEK = { hair: 'flat', hairCol: '#4a3220', skin: SK.fair, num: 1 };
const RIISE = { hair: 'buzz', hairCol: '#c88a4a', skin: SK.pale, num: 6 };
const SMICER = { hair: 'flat', hairCol: '#2a1a10', skin: SK.fair, num: 11 };
const ALONSO = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 14 };
const HAMANN = { hair: 'flat', hairCol: '#7a5a34', skin: SK.pale, num: 16 };
const HYYPIA = { hair: 'flat', hairCol: '#c8a060', skin: SK.pale, num: 4 };
const GARCIA = { hair: 'curly', hairCol: '#1a120c', skin: SK.olive, num: 10 };
const BAROS = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, num: 5 };
const TRAORE = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 21 };
const CISSE = { hair: 'buzz', hairCol: '#e0c070', skin: SK.dark, num: 9 };
const FINNAN = { hair: 'flat', hairCol: '#4a3220', skin: SK.pale, num: 3 };
const BENITEZ = { hair: 'buzz', hairCol: '#2a1a10', skin: SK.fair, beard: 'short', beardCol: '#2a1a10', glasses: true };
const MALDINI = { hair: 'long', hairCol: '#2a1a10', skin: SK.tan, num: 3, armband: '#ffd23f' };
const PIRLO = { hair: 'long', hairCol: '#1a120c', skin: SK.fair, stubble: 'rgba(30,20,10,0.6)', num: 21 };
const KAKA = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, num: 22 };
const SHEVA = { hair: 'flat', hairCol: '#6a4a2a', skin: SK.fair, num: 7 };
const CRESPO = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, num: 11 };
const DIDA = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 1 };
const GATTUSO = { hair: 'long', hairCol: '#1a120c', skin: SK.olive, beard: 'short', beardCol: '#1a120c', num: 8 };
const CAFU = { hair: 'none', skin: SK.dark, num: 2 };
const NESTA = { hair: 'long', hairCol: '#2a1a10', skin: SK.olive, num: 13 };
const STAM05 = { hair: 'none', skin: SK.fair, num: 31 };
const SEEDORF = { hair: 'buzz', hairCol: '#120c08', skin: SK.dark, num: 20 };
const SERGINHO = { hair: 'buzz', hairCol: '#120c08', skin: SK.med, num: 27 };
const TOMASSON = { hair: 'flat', hairCol: '#7a5a34', skin: SK.pale, num: 15 };
