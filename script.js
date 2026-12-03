// Ganti dengan email tujuan formulir kontak
const CONTACT_EMAIL = 'hello@example.com';
const $ = s => document.querySelector(s);

/* ---------- Bahasa ---------- */
const text = {
  en: {documentTitle:'BrandKamu — Digital Agency',navHome:'Go Digital',navProducts:'Products',navAgency:'The agency',navPortfolio:'Portfolio',contact:'CONTACT US',
    title:'Go Digital',subtitle:'A SMARTER WAY TO GROW YOUR BUSINESS',
    lead:'<b>Going digital</b> is a step-by-step path with a <b>clear aim: making your work simpler and your business stronger</b>. It means rethinking how you serve customers, organise tasks and measure results. <b>Start small, learn, and keep improving.</b>',
    hint:'Move the mouse over the board, use arrow keys, or drag on touch screens.',reset:'Restart',
    p1:'Fast, responsive websites that are easy to manage.',p2:'Online stores with a simple checkout flow.',p3:'Less manual work, clearer processes.',
    agency:'We are a small team of designers and developers. Replace this text with your own story.',
    w1:'Sample project 1',w2:'Sample project 2',w3:'Sample project 3',chat:'Hi! How can we help you?',
    name:'Name',message:'Message',close:'Close',send:'Write email',mailNote:'This opens your email app. Press send there to deliver the message.',
    win:'🎉 You reached the finish!',fell:'Oops, into a hole! Back to start.'},
  it: {documentTitle:'BrandKamu — Agenzia digitale',navHome:'Vai Digitale',navProducts:'Prodotti',navAgency:'L’agenzia',navPortfolio:'Portfolio',contact:'CONTATTACI',
    title:'Vai Digitale',subtitle:'UN MODO PIÙ INTELLIGENTE DI CRESCERE',
    lead:'<b>Diventare digitali</b> è un percorso graduale con un <b>obiettivo chiaro: semplificare il lavoro e rafforzare la tua attività</b>. Significa ripensare come servi i clienti, organizzi le attività e misuri i risultati. <b>Inizia in piccolo, impara e migliora.</b>',
    hint:'Muovi il mouse sul tavoliere, usa le frecce o trascina sul touch.',reset:'Ricomincia',
    p1:'Siti veloci, responsive e facili da gestire.',p2:'Negozi online con un acquisto semplice.',p3:'Meno lavoro manuale, processi più chiari.',
    agency:'Siamo un piccolo team di designer e sviluppatori. Sostituisci questo testo con la tua storia.',
    w1:'Progetto di esempio 1',w2:'Progetto di esempio 2',w3:'Progetto di esempio 3',chat:'Ciao! Come possiamo aiutarti?',
    name:'Nome',message:'Messaggio',close:'Chiudi',send:'Scrivi email',mailNote:'Si apre la tua app di posta. Premi invia per spedire il messaggio.',
    win:'🎉 Sei arrivato al traguardo!',fell:'Ops, in buca! Si riparte.'}
};
let lang = 'en', statusKey = '';
function setStatus(k){ statusKey = k; const status = $('#status'); if (status) status.textContent = k ? text[lang][k] : ''; }
function setLang(l){
  lang = l; document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = text[l][e.dataset.i18n]);
  document.querySelectorAll('[data-i18n-html]').forEach(e => e.innerHTML = text[l][e.dataset.i18nHtml]);
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
  setStatus(statusKey);
}
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

/* ---------- Menu, chat, kontak ---------- */
const menu = $('#menu'), burger = $('#burger'), chat = $('#chat'), dialog = $('#dialog');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.onclick = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); };
$('#chatToggle').onclick = e => { chat.hidden = !chat.hidden; e.currentTarget.setAttribute('aria-expanded', !chat.hidden); };
document.querySelectorAll('[data-open-contact]').forEach(b => b.onclick = () => { chat.hidden = true; dialog.showModal(); });
$('#close').onclick = () => dialog.close();
$('#form').onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website - ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\n' + d.get('email'))}`;
  dialog.close();
};
$('#year').textContent = new Date().getFullYear();

for (let i = 0; i < 12; i++) {
  const c = document.createElement('i');
  c.className = 'cloud';
  c.style.cssText = `top:${Math.random()*95}%;--s:${.3+Math.random()*.7};opacity:${.3+Math.random()*.6};animation-duration:${40+Math.random()*60}s;animation-delay:-${Math.random()*90}s`;
  $('#clouds').append(c);
}

/* ---------- Labirin kelereng (pseudo-3D di canvas) ---------- */
const mazeCanvas = $('#maze');
setLang('en');
if (mazeCanvas) {
const canvas = mazeCanvas, ctx = canvas.getContext('2d');
const W = 640, H = 540, S = 400, R = 9, HOLE = 12;
const START = {x:35, y:365}, GOAL = {x:20, y:20, w:50, h:40};
// Dinding: [x, y, lebar, tinggi] pada papan 400x400
const walls = [
  [0,330,280,10], [120,260,280,10], [0,190,130,10], [180,190,140,10],
  [80,120,320,10], [0,70,250,10], [310,40,10,80], [200,270,10,30], [180,130,10,60]
];
const holes = [[150,375],[320,360],[370,305],[70,300],[40,225],[150,230],[290,225],[370,160],[250,160],[100,155],[40,100],[360,40],[180,35]];
// Garis panduan: cari jalur aman dari start ke finish (BFS)
const guide = (() => {
  const free = (x,y) => x>=R && y>=R && x<=S-R && y<=S-R &&
    walls.every(([a,b,w,h]) => Math.hypot(x-Math.max(a,Math.min(x,a+w)), y-Math.max(b,Math.min(y,b+h))) >= R+3) &&
    holes.every(h => Math.hypot(x-h[0], y-h[1]) >= HOLE+2);
  const q = [[START.x, START.y, null]], seen = new Set();
  for (let i=0; i<q.length; i++){
    const [x,y] = q[i];
    if (x>GOAL.x && x<GOAL.x+GOAL.w && y>GOAL.y && y<GOAL.y+GOAL.h){
      const path = []; for (let n=q[i]; n; n=n[2]) path.push([n[0],n[1]]); return path;
    }
    for (const [dx,dy] of [[5,0],[-5,0],[0,5],[0,-5]]){
      const X=x+dx, Y=y+dy, k=X+','+Y;
      if (!seen.has(k) && free(X,Y)){ seen.add(k); q.push([X,Y,q[i]]); }
    }
  }
  return [];
})();
let ball, tilt = {x:0,y:0}, input = {x:0,y:0}, keys = {}, won = false, pause = 0;

function reset(){ ball = {...START, vx:0, vy:0}; won = false; pause = 0; input = {x:0,y:0}; setStatus(''); }
$('#reset').onclick = reset;

function pointer(e){
  const r = canvas.getBoundingClientRect();
  const clamp = v => Math.max(-1, Math.min(1, v));
  input = {x:clamp((e.clientX-r.left)/r.width*3-1.5), y:clamp((e.clientY-r.top)/r.height*3-1.5)};
}
canvas.onpointermove = pointer;
canvas.onpointerdown = e => { canvas.focus({preventScroll:true}); canvas.setPointerCapture(e.pointerId); pointer(e); };
canvas.onpointerleave = canvas.onpointerup = canvas.onpointercancel = () => input = {x:0,y:0};
const arrows = ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
addEventListener('keydown', e => {
  if (!arrows.includes(e.key) || dialog.open || !mazeCanvas || scrollY > mazeCanvas.offsetHeight) return;
  e.preventDefault(); keys[e.key] = true;
});
addEventListener('keyup', e => delete keys[e.key]);
addEventListener('blur', () => keys = {});

// Proyeksi: papan diputar 45°-an, diberi perspektif dan kemiringan
function project(x, y, z = 0){
  const u = x - S/2, v = y - S/2, a = .62;
  const rx = u*Math.cos(a) - v*Math.sin(a), ry = u*Math.sin(a) + v*Math.cos(a);
  const h = z + u*-tilt.x*.12 + v*-tilt.y*.12;
  const k = .94*900/(900 - ry*.55 - h*.5);
  return [W/2 + rx*k, 215 + (ry*.68 - h)*k, k];
}
function poly(points, fill){
  ctx.beginPath();
  points.forEach((p,i) => { const q = project(...p); i ? ctx.lineTo(q[0],q[1]) : ctx.moveTo(q[0],q[1]); });
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
const depth = (x,y) => x*Math.sin(.62) + y*Math.cos(.62);
function box(x,y,w,h,z0,z1,top='#e6d3a8'){
  const c = [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  // hanya sisi depan: kanan (+x) dan bawah (+y)
  poly([[...c[1],z0],[...c[2],z0],[...c[2],z1],[...c[1],z1]], '#b39563');
  poly([[...c[3],z0],[...c[2],z0],[...c[2],z1],[...c[3],z1]], '#c9ab7a');
  poly(c.map(p => [...p,z1]), top);
}
function disc(x,y,r,fill){
  poly(Array.from({length:20}, (_,i) => [x+r*Math.cos(i*Math.PI/10), y+r*Math.sin(i*Math.PI/10), 0]), fill);
}
function drawBall(){
  const [x,y,k] = project(ball.x, ball.y, R);
  const g = ctx.createRadialGradient(x-3,y-4,1,x,y,R*k);
  g.addColorStop(0,'#ffe7a0'); g.addColorStop(1,'#d97c00');
  ctx.beginPath(); ctx.arc(x,y,R*k,0,7); ctx.fillStyle = g; ctx.fill();
}
function draw(){
  ctx.clearRect(0,0,W,H);
  box(-24,-24,S+48,S+48,-60,-4,'#8d7650');
  poly([[0,0,0],[S,0,0],[S,S,0],[0,S,0]], '#f1e9ec');
  for (let i=0;i<20;i++) poly([[GOAL.x+i%5*10, GOAL.y+(i/5|0)*10],[GOAL.x+i%5*10+10, GOAL.y+(i/5|0)*10],[GOAL.x+i%5*10+10, GOAL.y+(i/5|0)*10+10],[GOAL.x+i%5*10, GOAL.y+(i/5|0)*10+10]], (i%5+(i/5|0))%2 ? '#222' : '#fff');
  holes.forEach(h => { disc(h[0],h[1],HOLE+2,'#a99a8a'); disc(h[0],h[1],HOLE,'#241c18'); });
  ctx.beginPath();
  guide.forEach((p,i) => {
    const a = guide[Math.max(0,i-4)], b = guide[Math.min(guide.length-1,i+4)];
    const q = project((a[0]+p[0]+b[0])/3, (a[1]+p[1]+b[1])/3);
    i ? ctx.lineTo(q[0],q[1]) : ctx.moveTo(q[0],q[1]);
  });
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.stroke();
  const s = project(START.x, START.y); ctx.fillStyle='#222'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('START', s[0], s[1]+3);
  // urutkan dari belakang ke depan; bingkai dipotong agar urutannya benar
  const items = walls.map(w => ({d:depth(w[0]+w[2]/2, w[1]+w[3]/2), f:() => box(...w,0,16)}));
  for (let i=0;i<8;i++){
    const t = i*50;
    [[t,-24,50,24],[t,S,50,24],[-24,t,24,50],[S,t,24,50]].forEach(w => items.push({d:depth(w[0]+w[2]/2,w[1]+w[3]/2), f:() => box(...w,-4,22)}));
  }
  [[-24,-24],[S,-24],[-24,S],[S,S]].forEach(([x,y]) => items.push({d:depth(x+12,y+12), f:() => box(x,y,24,24,-4,22)}));
  if (!pause) items.push({d:depth(ball.x, ball.y)+8, f:drawBall});
  items.sort((a,b) => a.d-b.d).forEach(i => i.f());
}
function step(){
  const kx = (keys.ArrowRight?1:0) - (keys.ArrowLeft?1:0), ky = (keys.ArrowDown?1:0) - (keys.ArrowUp?1:0);
  // arah layar diubah ke arah papan (papan terputar)
  const sx = kx || input.x, sy = ky || input.y;
  tilt.x += (sx*Math.cos(.62) + sy*Math.sin(.62) - tilt.x)*.1;
  tilt.y += (-sx*Math.sin(.62) + sy*Math.cos(.62) - tilt.y)*.1;
  if (pause) { if (!--pause) reset(); return; }
  if (won) return;
  ball.vx = (ball.vx + tilt.x*.13)*.965; ball.vy = (ball.vy + tilt.y*.13)*.965;
  for (let n=0;n<4;n++){
    ball.x += ball.vx/4; ball.y += ball.vy/4;
    if (ball.x<R){ball.x=R;ball.vx*=-.35} if (ball.x>S-R){ball.x=S-R;ball.vx*=-.35}
    if (ball.y<R){ball.y=R;ball.vy*=-.35} if (ball.y>S-R){ball.y=S-R;ball.vy*=-.35}
    for (const [x,y,w,h] of walls){
      const px = Math.max(x, Math.min(ball.x, x+w)), py = Math.max(y, Math.min(ball.y, y+h));
      const dx = ball.x-px, dy = ball.y-py, d = Math.hypot(dx,dy);
      if (d<R && d>0){
        const nx=dx/d, ny=dy/d, dot=ball.vx*nx+ball.vy*ny;
        ball.x += nx*(R-d); ball.y += ny*(R-d);
        if (dot<0){ball.vx -= 1.35*dot*nx; ball.vy -= 1.35*dot*ny;}
      }
    }
  }
  if (holes.some(h => Math.hypot(ball.x-h[0], ball.y-h[1]) < HOLE-2)) { pause = 60; setStatus('fell'); }
  if (ball.x<GOAL.x+GOAL.w && ball.x>GOAL.x && ball.y<GOAL.y+GOAL.h && ball.y>GOAL.y) { won = true; setStatus('win'); }
}
const dpr = Math.min(devicePixelRatio || 1, 2);
canvas.width = W*dpr; canvas.height = H*dpr; ctx.scale(dpr,dpr);
// langkah fisika tetap 60 Hz di layar apa pun
let last = 0, acc = 0;
function loop(t){
  acc += Math.min(t - (last || t), 100); last = t;
  while (acc >= 1000/60){ step(); acc -= 1000/60; }
  draw(); requestAnimationFrame(loop);
}
reset(); requestAnimationFrame(loop);
}
