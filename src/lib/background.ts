// @ts-nocheck
/**
 * Animated background + theme toggle. This is the original background code,
 * kept exactly as it was (only wrapped in a function so React can start it).
 *   "dark": starfield with shooting stars.   "gold": cream bokeh with golden sparkles.
 * It expects <canvas id="sky"> and <button id="theme"> to exist in the page.
 */
let started = false;
export function initBackground() {
  if (started) return;
  started = true;
  const $ = (id: string) => document.getElementById(id);
/* ===== Animated background + theme toggle =====
   "dark": starfield with shooting stars (as before).
   "gold": cream bokeh backdrop with golden sparkles falling down. */
(function(){
var root=document.documentElement,c=$('sky'),x=c.getContext('2d'),btn=$('theme'),
W,H,dpr=1,t=0,mode=root.getAttribute('data-theme')==='gold'?'gold':'dark',
reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
stars=[],shots=[],bg=null;

/* four-pointed sparkle path */
function starPath(g,cx,cy,L){g.beginPath();g.moveTo(cx,cy-L);g.quadraticCurveTo(cx,cy,cx+L,cy);g.quadraticCurveTo(cx,cy,cx,cy+L);g.quadraticCurveTo(cx,cy,cx-L,cy);g.quadraticCurveTo(cx,cy,cx,cy-L);g.closePath()}

function soft(g,cx,cy,r,rgb,a){var q=g.createRadialGradient(cx,cy,0,cx,cy,r);q.addColorStop(0,'rgba('+rgb+','+a+')');q.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}

/* static creamy bokeh layer, painted once per resize */
function buildBg(){
bg=document.createElement('canvas');bg.width=c.width;bg.height=c.height;
var b=bg.getContext('2d');b.scale(dpr,dpr);
var g=b.createLinearGradient(0,0,W,H);g.addColorStop(0,'#dcdcdc');g.addColorStop(.5,'#e3e1dc');g.addColorStop(1,'#dedee0');
b.fillStyle=g;b.fillRect(0,0,W,H);
var m=Math.max(W,H);
soft(b,W*.08,H*.85,m*.62,'255,250,236',.95);
soft(b,W*.92,H*.06,m*.42,'255,250,238',.85);
soft(b,W*.35,H*.5,m*.34,'255,248,230',.5);
var i,n=Math.round(W*H/20000);
for(i=0;i<n;i++){soft(b,W*Math.pow(Math.random(),1.3),Math.random()*H,Math.random()*28+6,'255,250,232',Math.random()*.16+.06)}
n=Math.min(900,Math.round(W*H/2600));
for(i=0;i<n;i++){b.fillStyle='rgba(255,244,205,'+(Math.random()*.6+.25)+')';b.beginPath();b.arc(W*Math.pow(Math.random(),1.5),Math.random()*H,Math.random()*1.2+.4,0,7);b.fill()}
}

function size(){
dpr=Math.min(window.devicePixelRatio||1,2);W=c.offsetWidth;H=c.offsetHeight;
c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);x.setTransform(dpr,0,0,dpr,0,0);
stars=[];for(var i=0;i<Math.round(W*H/2400);i++){var z=Math.random();stars.push({x:Math.random()*W,y:Math.random()*H,r:z*1.5+.2,v:z*1.1+.2,p:Math.random()*6})}
shots=[];buildBg();
}

/* same motion in both themes: twinkling dots drifting left + shooting stars.
   space = white on night sky, gold = golden on the cream backdrop */
function drawSky(gold){
x.globalAlpha=1;
if(gold)x.drawImage(bg,0,0,W,H);else x.clearRect(0,0,W,H);
var dot=gold?'#c98f1f':'#fff',streak=gold?'#c98f1f':'#fff';
stars.forEach(function(s){if(!reduce){s.x-=s.v;if(s.x<0){s.x=W;s.y=Math.random()*H}}x.globalAlpha=reduce?.7:.3+.7*Math.abs(Math.sin(t/22+s.p));x.fillStyle=dot;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});
x.globalAlpha=1;
if(!reduce){if(Math.random()<.02)shots.push({x:Math.random()*W,y:Math.random()*H*.6,l:0});
shots=shots.filter(function(s){s.x-=11;s.y+=4;s.l++;x.globalAlpha=1-s.l/40;x.strokeStyle=streak;x.lineWidth=1.5;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x+60,s.y-22);x.stroke();x.globalAlpha=1;return s.l<40})}
}

function render(){drawSky(mode==='gold')}
function frame(){render();t++;if(!reduce)requestAnimationFrame(frame)}

function label(){
var g=mode==='gold';
btn.innerHTML='<span class="ti" aria-hidden="true">'+(g?'🌌':'✨')+'</span><span class="tlab">'+(g?'Night sky':'Golden sky')+'</span>';
btn.setAttribute('aria-label',g?'Switch to the night sky background':'Switch to the golden sky background');
}
function setMode(m){mode=m;root.setAttribute('data-theme',m);try{localStorage.setItem('theme',m)}catch(e){}label();if(reduce)render()}
btn.addEventListener('click',function(){setMode(mode==='gold'?'dark':'gold')});

size();label();frame();
addEventListener('resize',function(){size();if(reduce)render()});
})();
}
