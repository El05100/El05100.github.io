// Citation and email copy buttons
const T="Numerical Investigation and Analysis on Thermal-Hydraulic Characteristics of an Elliptical Embossment Plate Heat Exchanger",D="10.38032/scse.2026.4.192";
const text={mail:"elhamyunus05100@gmail.com",
bib:`@inproceedings{antor2026elliptical,\n  author={Antor, Md. Nahid Uddin and Ahamed, Mohammed Istiak and Hossen, Ajgor and Alam, Syed Mohammad Faiaz Ul and Yunus, Elham and Rahman, Mohammad Hasanur},\n  title={${T}},\n  booktitle={SciEn Conference Series: Engineering},\n  volume={4},\n  pages={434--438},\n  year={2026},\n  doi={${D}}\n}`,
ieee:`M. N. U. Antor, M. I. Ahamed, A. Hossen, S. M. F. U. Alam, E. Yunus, and M. H. Rahman, “${T},” SciEn Conference Series: Engineering, vol. 4, pp. 434–438, 2026, doi: ${D}.`,
apa:`Antor, M. N. U., Ahamed, M. I., Hossen, A., Alam, S. M. F. U., Yunus, E., & Rahman, M. H. (2026). ${T}. SciEn Conference Series: Engineering, 4, 434–438. https://doi.org/${D}`};
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{
  const t=document.getElementById('toast');
  try{await navigator.clipboard.writeText(text[b.dataset.c]);t.textContent='Copied'}catch{t.textContent='Copy failed. Select the text manually.'}
  setTimeout(()=>t.textContent='',2000);
});

// Hero flow illustration
{const c=document.getElementById('flow'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let soft=true,t=0,W,H,paused=still;
const P=Array.from({length:420},()=>({u:Math.random(),v:Math.random()*2-1})),Q=Array.from({length:90},()=>({a:Math.random()*7,r:.2+Math.random()*.7}));
const amp=()=>H*.27*(1+(soft?.14*Math.sin(t*.05):0)),g=u=>Math.exp(-(((u-.55)/.11)**2));
function size(){const d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);draw()}
function draw(){
 x.clearRect(0,0,W,H);const m=H*.66,h=H*.17,A=amp();
 x.strokeStyle='#e8eef8';x.lineWidth=2.5;
 for(const top of[1,0]){x.beginPath();for(let i=0;i<=100;i++){const u=i/100;x.lineTo(u*W,top?m-h-A*g(u):m+h)}x.stroke()}
 for(const p of P){const s=1-p.v*p.v,y=m+p.v*h*.92-(p.v<0?-p.v*A*g(p.u)*.35:0);
  x.fillStyle=`hsl(${220-200*s} 90% 62%)`;x.fillRect(p.u*W,y,3+s*7,2)}
 for(const q of Q){x.fillStyle='#5b9bff';x.fillRect(.55*W+Math.cos(q.a)*q.r*W*.075,m-h-A*.42+Math.sin(q.a)*q.r*A*.45,3,3)}
}
function step(){t++;const beat=1+.5*Math.max(0,Math.sin(t*.05));
 for(const p of P)p.u=(p.u+.006*(1.05-p.v*p.v)*beat)%1;for(const q of Q)q.a+=.018*beat;draw();if(!paused)requestAnimationFrame(step)}
for(const id of['rigid','soft'])document.getElementById(id).onclick=()=>{soft=id==='soft';document.getElementById('rigid').setAttribute('aria-pressed',!soft);document.getElementById('soft').setAttribute('aria-pressed',soft);draw()};
const pb=document.getElementById('pause');
const label=()=>{pb.textContent=paused?'Play':'Pause';pb.setAttribute('aria-pressed',paused)};
pb.onclick=()=>{paused=!paused;label();if(!paused)step()};
addEventListener('resize',size);size();label();if(!paused)step();}

// Theme switch
document.getElementById('theme').onclick=()=>{
  const r=document.documentElement;
  const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('theme',r.dataset.theme)}catch{}
};
// Click or press Enter on a figure to enlarge it
const zoom=document.getElementById('zoom');
document.querySelectorAll('.gal img').forEach(img=>{
  img.tabIndex=0;img.setAttribute('role','button');
  const open=()=>{const z=zoom.querySelector('img');z.src=img.src;z.alt=img.alt;
    zoom.querySelector('p').textContent=img.nextElementSibling.textContent;zoom.showModal()};
  img.onclick=open;
  img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
});
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
// Highlight the section in view
const links=[...document.querySelectorAll('.links a')];
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>
  a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-20% 0px -70% 0px'});
links.forEach(a=>{const s=document.querySelector(a.hash);if(s)seen.observe(s)});
