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
