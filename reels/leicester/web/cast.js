// ===== Leicester 2015-16 cast (look-alike chibis) =====
Object.assign(KITS, {
  lei: { top: '#1747a6', shorts: '#ffffff', sockCol: '#1747a6', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  leigk: { top: '#2bb04f', shorts: '#2bb04f', sockCol: '#2bb04f', numCol: '#ffffff', shoe: '#141414', collar: '#141414', glove: '#f4f4f4' },
  che: { top: '#1d3fa0', shorts: '#1d3fa0', sockCol: '#ffffff', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  tot: { top: '#f4f4f4', shorts: '#1b2347', sockCol: '#f4f4f4', numCol: '#1b2347', shoe: '#141414', collar: '#1b2347' },
  suit: { top: '#1c2742', shorts: '#1c2742', shoe: '#141414', tie: '#1c2742', shirt: '#ffffff', sleeve: 'long' },
  casual: { top: '#2d2d33', shorts: '#3b4a6b', shoe: '#f4f4f4' },
  overall: { top: '#5d7a8c', shorts: '#5d7a8c', sockCol: '#3b4a56', shoe: '#2b2b2b', collar: '#3b4a56' },
});
const SK = { pale: '#f6dccb', fair: '#f3d6c0', tan: '#d8a47a', med: '#b47a52', dark: '#6b4128', deep: '#5a3420', olive: '#e2b48c' };
const VARDY = { hair: 'spiky', hairCol: '#b08850', skin: SK.pale, stubble: 'rgba(120,85,50,0.55)', browCol: '#7a5a34', num: 9 };
const MAHREZ = { hair: 'slick', hairCol: '#16110d', skin: SK.tan, beard: 'thin', beardCol: '#16110d', num: 26 };
const KANTE = { hair: 'buzz', hairCol: '#140e0a', skin: SK.dark, num: 14, browCol: '#140e0a' };
const SCHMEI = { hair: 'blond', hairCol: '#e0c070', skin: SK.fair, stubble: 'rgba(170,130,70,0.55)', browCol: '#a88440', num: 1 };
const MORGAN = { hair: 'none', skin: SK.deep, beard: 'short', beardCol: '#120c08', num: 5, armband: '#ffd23f' };
const RANIERI = { hair: 'swept', hairCol: '#d4d4d8', skin: SK.olive, wrinkles: true, browCol: '#8a8a90' };
const LEI = (who, extra = {}) => Object.assign(kit(who === SCHMEI ? 'leigk' : 'lei'), who, extra);
