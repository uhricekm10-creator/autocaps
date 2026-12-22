const MAPLE = [[0, -1], [0.14, -0.72], [0.32, -0.8], [0.26, -0.33], [0.56, -0.58], [0.5, -0.4], [0.84, -0.46], [0.72, -0.22], [0.88, -0.12], [0.46, 0.2], [0.52, 0.36], [0.08, 0.3], [0.07, 0.72], [-0.07, 0.72], [-0.08, 0.3], [-0.52, 0.36], [-0.46, 0.2], [-0.88, -0.12], [-0.72, -0.22], [-0.84, -0.46], [-0.5, -0.4], [-0.56, -0.58], [-0.26, -0.33], [-0.32, -0.8], [-0.14, -0.72]];
const FLAGS = ['usa', 'jpn', 'kor', 'urs', 'frg', 'can', 'gbr', 'fra', 'ita', 'aus', 'hun', 'ned', 'swe', 'bra', 'esp', 'chn'];
function flagArt(id) { // draws in a 150 x 100 box
  const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
  const star = (cx, cy, r, c) => { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); };
  const disc = (cx, cy, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); };
  switch (id) {
    case 'usa': for (let i = 0; i < 13; i++) R(0, i * 100 / 13, 150, 100 / 13 + 0.5, i % 2 ? '#fff' : '#c8202f'); R(0, 0, 64, 54, '#22397a');
      for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) disc(7 + k * 12.5 + (r % 2) * 6, 8 + r * 12.5, 2.4, '#fff'); break;
    case 'jpn': R(0, 0, 150, 100, '#fff'); disc(75, 50, 30, '#c8202f'); break;
    case 'kor': R(0, 0, 150, 100, '#fff'); ctx.fillStyle = '#c8202f'; ctx.beginPath(); ctx.arc(75, 50, 25, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#22397a'; ctx.beginPath(); ctx.arc(75, 50, 25, 0, Math.PI); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 4; for (const [x, y, a] of [[30, 22, 0.6], [120, 22, -0.6], [30, 78, -0.6], [120, 78, 0.6]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(k * 6, -12); ctx.lineTo(k * 6, 12); ctx.stroke(); } ctx.restore(); } break;
    case 'urs': R(0, 0, 150, 100, '#cc1f1f'); star(22, 18, 8, '#ffd23f'); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(22, 38, 10, 0.3, 2.8); ctx.stroke(); break;
    case 'frg': R(0, 0, 150, 34, '#111'); R(0, 33, 150, 34, '#d22'); R(0, 66, 150, 34, '#f5c518'); break;
    case 'can': R(0, 0, 150, 100, '#fff'); R(0, 0, 38, 100, '#d52b1e'); R(112, 0, 38, 100, '#d52b1e');
      ctx.fillStyle = '#d52b1e'; ctx.beginPath(); for (const [x, y] of MAPLE) ctx.lineTo(75 + x * 30, 48 + y * 30); ctx.closePath(); ctx.fill(); break;
    case 'gbr': R(0, 0, 150, 100, '#1f3a7a'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, 100); ctx.moveTo(150, 0); ctx.lineTo(0, 100); ctx.stroke();
      ctx.strokeStyle = '#c8202f'; ctx.lineWidth = 7; ctx.stroke(); R(0, 36, 150, 28, '#fff'); R(61, 0, 28, 100, '#fff'); R(0, 42, 150, 16, '#c8202f'); R(67, 0, 16, 100, '#c8202f'); break;
    case 'fra': R(0, 0, 50, 100, '#22397a'); R(50, 0, 50, 100, '#fff'); R(100, 0, 50, 100, '#d52b1e'); break;
    case 'ita': R(0, 0, 50, 100, '#119a48'); R(50, 0, 50, 100, '#fff'); R(100, 0, 50, 100, '#d52b1e'); break;
    case 'aus': R(0, 0, 150, 100, '#1f3a7a'); R(0, 20, 70, 10, '#fff'); R(30, 0, 10, 50, '#fff'); R(0, 22, 70, 6, '#c8202f'); R(32, 0, 6, 50, '#c8202f'); star(35, 76, 12, '#fff'); for (const [x, y] of [[112, 22], [128, 48], [100, 58], [116, 84]]) star(x, y, 7, '#fff'); break;
    case 'hun': R(0, 0, 150, 34, '#d52b1e'); R(0, 33, 150, 34, '#fff'); R(0, 66, 150, 34, '#2f8a4a'); break;
    case 'ned': R(0, 0, 150, 34, '#c8202f'); R(0, 33, 150, 34, '#fff'); R(0, 66, 150, 34, '#22397a'); break;
    case 'swe': R(0, 0, 150, 100, '#1f6fb8'); R(0, 40, 150, 20, '#f5c518'); R(44, 0, 20, 100, '#f5c518'); break;
    case 'bra': R(0, 0, 150, 100, '#119a48'); ctx.fillStyle = '#f5c518'; ctx.beginPath(); ctx.moveTo(75, 10); ctx.lineTo(140, 50); ctx.lineTo(75, 90); ctx.lineTo(10, 50); ctx.closePath(); ctx.fill(); disc(75, 50, 22, '#22397a'); break;
    case 'esp': R(0, 0, 150, 25, '#c8202f'); R(0, 25, 150, 50, '#f5c518'); R(0, 75, 150, 25, '#c8202f'); break;
    case 'den': R(0, 0, 150, 100, '#c8102e'); R(0, 42, 150, 16, '#fff'); R(42, 0, 16, 100, '#fff'); break;
    case 'ger': R(0, 0, 150, 34, '#111'); R(0, 33, 150, 34, '#d22'); R(0, 66, 150, 34, '#f5c518'); break;
    case 'yug': R(0, 0, 150, 34, '#1f3f9a'); R(0, 33, 150, 34, '#fff'); R(0, 66, 150, 34, '#c8202f'); star(75, 50, 22, '#f5c518'); star(75, 50, 18, '#c8202f'); break;
    case 'col': R(0, 0, 150, 50, '#fcd116'); R(0, 50, 150, 25, '#003893'); R(0, 75, 150, 25, '#ce1126'); break;
    case 'cmr': R(0, 0, 50, 100, '#007a5e'); R(50, 0, 50, 100, '#ce1126'); R(100, 0, 50, 100, '#fcd116'); star(75, 50, 14, '#fcd116'); break;
    case 'eng': R(0, 0, 150, 100, '#fff'); R(0, 40, 150, 20, '#c8202f'); R(65, 0, 20, 100, '#c8202f'); break;
    case 'sco': R(0, 0, 150, 100, '#1f5fb0'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, 100); ctx.moveTo(150, 0); ctx.lineTo(0, 100); ctx.stroke(); break;
    case 'cis': R(0, 0, 150, 100, '#fff'); ctx.fillStyle = '#1f3f9a'; ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CIS', 75, 52); break;
    case 'tch': R(0, 0, 150, 50, '#fff'); R(0, 50, 150, 50, '#d7141a'); ctx.fillStyle = '#11457e'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(75, 50); ctx.lineTo(0, 100); ctx.closePath(); ctx.fill(); break;
    case 'chn': R(0, 0, 150, 100, '#de2910'); star(25, 25, 15, '#ffde00'); for (const [x, y] of [[50, 10], [60, 22], [60, 38], [50, 50]]) star(x, y, 5, '#ffde00'); break;
  }
}
