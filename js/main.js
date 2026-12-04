(()=>{
const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a);
/* ===== DATA ===== */
const ADDR='Raj Banquets, St Thomas church, Bus Depot Rd, nr. Prem auto, opp. Image hotel, Syndicate, Kalyan, Maharashtra 421301';
const E=[
{n:'Haldi ceremony',d:'25 December 2026(Friday)',w:'',t:'6:00 PM to 11:00 PM',v:'Sai Leela Hall, Near Don Bosco school, Adharwadi,Kalyan West',l:'https://maps.app.goo.gl/w587aVzjYB2U8AdH6'},
{n:'Wedding',d:'27/12/26',w:'Sunday',t:'11am',v:ADDR,l:'https://maps.app.goo.gl/uLVPJ113qWB5LYBe8'}];
$('#tl').innerHTML=E.map((e,i)=>`<div class="it r" style="--d:${i*.1}s"><span class="mk">${i+1}</span><div class="card"><h3>${e.n}</h3><p>${e.d}${e.w?' · '+e.w:''}</p><p>${e.t}</p><p>${e.v}</p>${e.l?`<a href="${e.l}" target="_blank" rel="noopener">Get Directions</a>`:''}</div></div>`).join('');
/* ===== COUNTDOWN (fixed IST) ===== */
const T=Date.parse('2026-12-27T11:00:00+05:30'),cw=$('#cdw');let done=false;
function tick(){let s=Math.floor((T-Date.now())/1e3);if(s<=0){if(!done){cw.innerHTML='<p class="jm">Just Married</p>';done=true}return}
const v=[[Math.floor(s/86400),'Days'],[Math.floor(s%86400/3600),'Hours'],[Math.floor(s%3600/60),'Minutes'],[s%60,'Seconds']];
cw.innerHTML=v.map(a=>`<div class="cb"><b>${a[0]}</b><small>${a[1]}</small></div>`).join('')}
tick();setInterval(tick,1000);
/* ===== ALBUM + LIGHTBOX ===== */
const pos=['50% 28%','50% 40%'],gr=$('#gr'),lb=$('#lb'),li=$('#li');let ci=0,tx=0;
for(let i=1;i<=2;i++)gr.insertAdjacentHTML('beforeend',`<button data-i="${i-1}" aria-label="Open photo ${i}"><img src="images/photo${i}.jpg" alt="Sayali and Sahil, photo ${i}" loading="lazy" style="object-position:${pos[i-1]}"></button>`);
function show(i){ci=(i+2)%2;li.src='images/photo'+(ci+1)+'.jpg';li.alt='Sayali and Sahil, photo '+(ci+1);$('#lc').textContent=(ci+1)+' / 2'}
gr.onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);lb.classList.add('on')}};
$('#lx').onclick=()=>lb.classList.remove('on');$('#lp').onclick=()=>show(ci-1);$('#ln').onclick=()=>show(ci+1);
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(ci-1);if(e.key==='ArrowRight')show(ci+1)});
lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(ci+(d<0?1:-1))},{passive:true});
/* ===== SCROLL REVEAL ===== */
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.r').forEach(e=>io.observe(e));
/* ===== LANTERNS ===== */
$('#lan').onclick=()=>{if(rm)return;for(let i=0;i<3;i++){const l=document.createElement('div');l.className='lan';l.style.left=rnd(15,80)+'vw';l.style.setProperty('--dx',rnd(-40,40)+'px');l.style.animationDelay=i*.5+'s';document.body.appendChild(l);setTimeout(()=>l.remove(),8500)}};
/* ===== PLANE FLIGHT PATH ===== */
const fl=$('#fl'),pb=$('#pb'),pt=$('#pt'),cr=$('#cr'),pl=$('#pl');let tab=[];
function build(){const W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,n=Math.max(4,Math.round(H/900));
fl.style.height=H+'px';let px=W*.1,d=`M${px} 0`;
for(let i=1;i<=n;i++){const x=i%2?W*.9:W*.1,y0=H*(i-1)/n,y1=H*i/n,ym=(y0+y1)/2;d+=` C${px} ${ym} ${x} ${ym} ${x} ${y1}`;px=x}
pb.setAttribute('d',d);pt.setAttribute('d',d);cr.setAttribute('width',W);
const len=pb.getTotalLength();tab=[];for(let i=0;i<=500;i++){const p=pb.getPointAtLength(len*i/500);tab.push([p.x,p.y])}fly()}
function fly(){if(!tab.length)return;const y=scrollY+innerHeight*.42;let a=0,b=tab.length-1;
while(b-a>1){const m=(a+b)>>1;tab[m][1]<y?a=m:b=m}
const p=tab[a],q=tab[b],k=q[1]===p[1]?0:Math.min(1,Math.max(0,(y-p[1])/(q[1]-p[1]))),x=p[0]+(q[0]-p[0])*k,ang=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
pl.style.transform=`translate3d(${x-34}px,${y-22}px,0) rotate(${ang-35}deg)`;cr.setAttribute('height',Math.max(0,y))}
/* ===== PARALLAX ===== */
const hb=$('#hb');let tk=false;
addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;if(!rm)hb.style.transform=`translate3d(0,${scrollY*.35}px,0)`;if(!rm)fly()})},{passive:true});
addEventListener('resize',()=>{build();size()});new ResizeObserver(build).observe(document.body);
/* ===== EFFECTS (start after reveal) ===== */
const cv=$('#gl'),cx=cv.getContext('2d');let dpr=1,P=[],run=false;
function size(){dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
function draw(){const t=performance.now();cx.clearRect(0,0,innerWidth,innerHeight);P=P.filter(p=>t-p.t<p.l);
P.forEach(p=>{const a=1-(t-p.t)/p.l;if(p.rp){cx.strokeStyle=`rgba(232,163,61,${a*.6})`;cx.lineWidth=2;cx.beginPath();cx.arc(p.x,p.y,p.r*(2.2-a*1.2),0,6.3);cx.stroke()}else{const r=p.r*(.9+.15*Math.sin(t/70)),g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(255,200,110,${a*.45})`);g.addColorStop(1,'rgba(232,163,61,0)');cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,r,0,6.3);cx.fill()}});
P.length?requestAnimationFrame(draw):run=false}
function add(x,y,r,l,rp){P.push({x,y,r,l,rp,t:performance.now()});if(!run){run=true;requestAnimationFrame(draw)}}
function effects(){if(rm)return;size();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')add(e.clientX,e.clientY,30,550)},{passive:true});
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')add(e.clientX,e.clientY,36,750,1)},{passive:true});
const pe=$('#pe'),cs=['#DF4C74','#FC8A2D','#C42B34','#9E9820'];
for(let i=0;i<(innerWidth<700?10:18);i++){const p=document.createElement('i');p.className='pt';p.style.cssText=`left:${rnd(0,100)}%;--s:${rnd(10,16)}px;--c:${cs[i%4]};--t:${rnd(14,22)}s;--w:-${rnd(0,20)}s;--dx:${rnd(15,45)}px`;pe.appendChild(p)}
const ge=$('#ge'),gc=['#f3d79b','#fffaf0','#e8a33d'];
for(let i=0;i<28;i++){const g=document.createElement('i');g.className='gl';g.style.cssText=`left:${rnd(0,98)}%;top:${rnd(0,96)}%;--s:${rnd(8,14)}px;--c:${gc[i%3]};--t:${rnd(2.5,5)}s;--w:-${rnd(0,5)}s`;ge.appendChild(g)}}
/* ===== OPEN ===== */
const env=$('#env');let opened=false;
function open(){if(opened)return;opened=true;
const fin=()=>{env.classList.add('gone');document.body.classList.remove('lock');effects();build()};
if(rm){fin();return}
for(let i=0;i<22;i++){const s=document.createElement('i');s.className='fx';s.style.setProperty('--x',rnd(-170,170)+'px');s.style.setProperty('--y',rnd(-190,90)+'px');s.style.transitionDelay=rnd(.3,.6)+'s';env.querySelector('.stage').appendChild(s)}
env.classList.add('go');setTimeout(fin,1700)}
$('#seal').onclick=open;$('.stage').onclick=open;
addEventListener('keydown',e=>{if(!opened&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open()}});
build();
})();
