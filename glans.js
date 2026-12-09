/* Glans v4 · gedeeld script. Elk blok draait alleen als het element op de pagina staat. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rust=matchMedia('(prefers-reduced-motion:reduce)').matches;
const shot=location.search.includes('shot');

// nav: wordt vast na scrollen, telefoonmenu
const nav=$('.nav');
if(nav){const z=()=>nav.classList.toggle('vast',scrollY>40);addEventListener('scroll',z,{passive:true});z();
  const k=$('.menu-knop');k&&k.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');k.setAttribute('aria-expanded',o);});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')&&k){document.body.classList.remove('menu-open');k.setAttribute('aria-expanded',false);k.focus();}});
  $$('.laken a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));}

// zacht verschijnen
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach((el,i)=>{if(shot)el.classList.add('in');else io.observe(el);});

// inschrijven: zonder vinkje -> Brevo-formulier 'alleen gids', met vinkje -> gids + tips. Daarna naar de bedankpagina.
// Buiten de echte site (voorbeeld) tonen we alleen de bevestiging en sturen we niets.
$$('form.inschrijf-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(f.email_address_check&&f.email_address_check.value)return;
  if(!location.hostname.endsWith('github.io')){f.classList.add('klaar');return;}
  const x=f.querySelector('.extra'),url=x&&!x.checked&&f.dataset.alleen?f.dataset.alleen:f.action,b=f.querySelector('button[type=submit]');if(b){b.disabled=true;b.textContent='Even geduld…';}
  const ga=()=>location.href=(document.querySelector('link[rel=stylesheet][href*="glans.css"]').getAttribute('href').replace('glans.css',''))+'bedankt.html';
  fetch(url+'?isAjax=1',{method:'POST',body:new FormData(f),mode:'no-cors'}).then(ga,ga);}));
// bedankpagina na contactformulier
{const bd=document.querySelector('.bedankt');if(bd&&new URLSearchParams(location.search).get('van')==='contact'){bd.innerHTML='<p class="lead">'+bd.dataset.contact+'</p><a class="btn geel" href="index.html">Terug naar Glans</a>';}}

// tips filteren
const chips=$('.chips');
if(chips){chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',chips).forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.k;
  $$('.kaarten .kaart').forEach(c=>c.hidden=!(k==='alles'||c.dataset.kamer===k));});
  const q=new URLSearchParams(location.search).get('kamer');if(q){const b=$(`button[data-k="${q}"]`,chips);b&&b.click();}}

// artikel: inhoudsopgave uit de h2's
const inh=$('.inhoud ol'),tekst=$('.tekst');
if(inh&&tekst){const hs=$$('h2',tekst);hs.forEach((h,i)=>{h.id=h.id||'d'+i;inh.insertAdjacentHTML('beforeend',`<li><a href="#${h.id}">${h.textContent.replace(/[:?].*$/,'')}</a></li>`);});
  const ls=$$('a',inh);const sp=()=>{let n=0;hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<160)n=i;});ls.forEach((a,i)=>a.classList.toggle('nu',i===n));};addEventListener('scroll',sp,{passive:true});sp();}

// HOME 1: beslagen glas dat je schoonveegt
const hero=$('.hero');
if(hero){const cv=$('canvas',hero),cx=cv.getContext('2d'),img=$('.scherp',hero),veg=$('.veger',hero),tip=$('.tip',hero);
  const mist=document.createElement('canvas'),mx=mist.getContext('2d');let W,H,D,klaar=false,laatst=null,geveegd=0;
  const cover=(c,w,h,px)=>{const r=Math.max(w/img.naturalWidth,h/img.naturalHeight),iw=img.naturalWidth*r,ih=img.naturalHeight*r;c.drawImage(img,(w-iw)*px,(h-ih)/2,iw,ih);};
  function maakMist(){D=Math.min(devicePixelRatio||1,1.5);W=hero.clientWidth;H=hero.clientHeight;
    for(const c of [cv,mist]){c.width=W*D;c.height=H*D;}
    mx.setTransform(D,0,0,D,0,0);mx.filter='blur(16px)';cover(mx,W,H,.7);mx.filter='none';
    mx.fillStyle='rgba(238,240,239,.64)';mx.fillRect(0,0,W,H);
    const g=mx.createLinearGradient(0,0,W*.6,0);g.addColorStop(0,'rgba(243,241,238,.6)');g.addColorStop(1,'rgba(243,241,238,0)');mx.fillStyle=g;mx.fillRect(0,0,W,H);
    let n=Math.round(W*H/900);while(n--){const x=Math.random()*W,y=Math.random()*H,r=Math.random()<.92?Math.random()*1.6+.4:Math.random()*4+2;
      mx.fillStyle='rgba(120,128,130,.18)';mx.beginPath();mx.ellipse(x,y+r*.25,r,r*1.1,0,0,7);mx.fill();
      mx.fillStyle='rgba(255,255,255,.75)';mx.beginPath();mx.arc(x-r*.3,y-r*.35,r*.45,0,7);mx.fill();}
    cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.drawImage(mist,0,0);klaar=true;}
  function veeg(a,b,r){cx.setTransform(D,0,0,D,0,0);cx.globalCompositeOperation='destination-out';cx.globalAlpha=1;
    const st=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/(r*.25)));
    for(let i=0;i<=st;i++){const x=a.x+(b.x-a.x)*i/st,y=a.y+(b.y-a.y)*i/st,g=cx.createRadialGradient(x,y,r*.35,x,y,r);
      g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();}}
  (function tik(){if(klaar&&!rust){cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=.006;cx.drawImage(mist,0,0);cx.globalAlpha=1;}requestAnimationFrame(tik);})();
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
  hero.addEventListener('pointermove',e=>{const p=pos(e);veg.style.transform=`translate(${p.x}px,${p.y}px)`;if(!klaar)return;
    if(e.target.closest('a,button'))return laatst=null;veeg(laatst||p,p,e.pointerType==='touch'?60:58);laatst=p;if(++geveegd>25)tip.classList.add('weg');});
  hero.addEventListener('pointerleave',()=>laatst=null);
  let tl=null;hero.addEventListener('touchstart',e=>{const t=e.touches[0];tl=pos(t);},{passive:true});
  hero.addEventListener('touchmove',e=>{if(!klaar)return;const t=e.touches[0],p=pos(t);if(tl)veeg(tl,p,64);tl=p;if(++geveegd>25)tip.classList.add('weg');},{passive:true});
  hero.addEventListener('touchend',()=>tl=null,{passive:true});hero.addEventListener('pointerup',()=>laatst=null);
  function intro(){const pad=[],w=W,h=H,m=w<900;for(let t=0;t<=1;t+=.02){pad.push(m?{x:w*(.5+.5*Math.sin(t*Math.PI*3.2-1.4)),y:h*(.12+.72*t)}:{x:w*(.5+.42*t),y:h*(.28+.2*Math.sin(t*Math.PI*1.6)+.1*t)});}
    let i=0,v=pad[0];(function stap(){for(let k=0;k<(shot?99:2)&&i<pad.length;k++,i++){veeg(v,pad[i],m?72:96);v=pad[i];}if(i<pad.length)requestAnimationFrame(stap);})();}
  const start=()=>{maakMist();setTimeout(intro,shot?0:900);};
  img.complete&&img.naturalWidth?start():img.addEventListener('load',start);
  let rt;addEventListener('resize',()=>{if(Math.abs(hero.clientWidth-W)<2)return;clearTimeout(rt);rt=setTimeout(maakMist,200);});}

// HOME 2: plons in het woord "glans", dan open naar de kamer
const zs=$('#zoom');
if(zs){const w=$('.zoom__masker',zs),vid=$('.zoom__vid',zs),fo=$('.zoom__foto',zs),tk=$('.zoom__tekst',zs);
  vid.src=innerWidth<900?vid.dataset.s:vid.dataset.l;vid.load();
  let doel=0,nu=0;const meet=()=>{const r=zs.getBoundingClientRect();doel=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));};
  const cl=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
  (function tik(){nu+=(doel-nu)*.09;const p=nu;
    const z=cl(.12,.55,p);w.style.transform=`scale(${1+Math.pow(z,2.2)*28})`;w.style.opacity=1-cl(.45,.58,p);
    if(vid.duration){const vt=cl(0,.62,p)*(vid.duration-.05);if(Math.abs(vid.currentTime-vt)>.03)vid.currentTime=vt;}
    fo.style.opacity=cl(.58,.74,p);fo.style.transform=`scale(${1.12-cl(.58,.9,p)*.12})`;
    const t=cl(.74,.88,p);tk.style.opacity=t;tk.style.transform=`translateY(calc(-40% + ${(1-t)*40}px))`;
    requestAnimationFrame(tik);})();
  addEventListener('scroll',meet,{passive:true});addEventListener('resize',meet);meet();}

// HOME 3: kamerkiezer
const kz=$('.kiezer');
if(kz){const R=JSON.parse(kz.dataset.kamers),rol=$('.rol>div',kz),bo=$('.borden',kz),du=$('.duimen',kz),li=$('.kz-lijst',kz),bk=$('.kz-in .btn',kz);
  R.forEach((r,i)=>{rol.insertAdjacentHTML('beforeend',`<section><h3>${r.n}</h3><p>${r.t}</p></section>`);
    bo.insertAdjacentHTML('beforeend',`<div class="bord" style="background-image:url(${r.img})"></div>`);
    const b=document.createElement('button');b.innerHTML=`<i style="background-image:url(${r.img})"></i><span>${r.n}</span>`;b.onclick=()=>{zet(i);herstart();};du.appendChild(b);
    const l=document.createElement('button');l.textContent=r.n;l.onclick=()=>{zet(i);herstart();};li.appendChild(l);});
  let k=0,tm;
  function zet(i){k=i;const r=R[i];$('.paneel',kz).style.backgroundColor=r.c;kz.dataset.licht=r.l;rol.style.transform=`translateY(${-i*160}px)`;
    $$('.bord',bo).forEach((b,j)=>{b.classList.toggle('na',j>i);b.classList.toggle('voor',j<i);});
    [...du.children].forEach((b,j)=>b.classList.toggle('on',j===i));[...li.children].forEach((b,j)=>b.classList.toggle('on',j===i));
    bk.href=r.href;bk.textContent='Bekijk '+r.n.toLowerCase();}
  function herstart(){clearInterval(tm);if(!rust)tm=setInterval(()=>zet((k+1)%R.length),4800);}
  zet(0);herstart();}
})();
// productpagina: koopbalk verschijnt na de hero
(()=>{const kb=document.querySelector('.koopbalk'),ph=document.querySelector('.ph');if(!kb||!ph)return;
  const z=()=>kb.classList.toggle('op',ph.getBoundingClientRect().bottom<0);addEventListener('scroll',z,{passive:true});z();})();
// productpagina: beeldreeks loopt mee met scrollen (soepeler dan een video, ook op iPhone)
(()=>{const w=document.querySelector('.ph-scroll:not(.stil)');if(!w)return;const cv=w.querySelector('.ph-film'),ph=w.querySelector('.ph');if(!cv)return;
  const n=+cv.dataset.n,klein=innerWidth<900,pre=cv.dataset.pad+(klein?'s':'l'),cx=cv.getContext('2d'),B=new Array(n);
  // vellen: vel j bevat beelden j, j+V, j+2V ... onder elkaar; vel 0 geeft meteen beelden over de hele film
  const V=+cv.dataset.v||12,per=Math.ceil(n/V),naam=j=>pre+String(j).padStart(2,'0')+'.webp';
  const volg=[];for(const st of [V,6,3,1])for(let j=0;j<V;j+=st)if(!volg.includes(j))volg.push(j);
  let bezig=0,q=0;const laad=()=>{while(bezig<3&&q<volg.length){const j=volg[q++],im=new Image();bezig++;im.decoding='async';im.onload=()=>{for(let t=0;t<per&&j+V*t<n;t++)B[j+V*t]={im,t};bezig--;teken(true);laad();};im.onerror=()=>{bezig--;laad();};im.src=naam(j);}};laad();
  let W=0,H=0,px=.88;const maat=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cx.setTransform(d,0,0,d,0,0);
    px=klein?(parseFloat(getComputedStyle(ph).getPropertyValue('--mpos'))||60)/100:.88;teken(true);};
  let getekend=-1;const teken=(f)=>{let i=Math.round(nu);if(!f&&i===getekend)return;let b=null;for(let k=0;k<n&&!b;k++)b=B[i-k]||B[i+k]||null;if(!b)return;const im=b.im,fw=im.naturalWidth,fh=im.naturalHeight/per;
    const r=Math.max(W/fw,H/fh),iw=fw*r,ih=fh*r;cx.drawImage(im,0,b.t*fh,fw,fh,(W-iw)*px,(H-ih)/2,iw,ih);getekend=i;if(!cv.classList.contains('klaar'))cv.classList.add('klaar');};
  let doel=0,nu=0;const meet=()=>{const r=w.getBoundingClientRect(),h=w.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/h));doel=p*(n-1);ph.classList.toggle('voorbij',p>.04);};
  (function tik(){nu+=(doel-nu)*.25;if(Math.abs(doel-nu)<.01)nu=doel;teken();requestAnimationFrame(tik);})();
  addEventListener('scroll',meet,{passive:true});addEventListener('resize',()=>{maat();meet();});maat();meet();})();
(()=>{const w=document.querySelector('.ph-scroll.stil');if(!w)return;const ph=w.querySelector('.ph');const z=()=>{const r=ph.getBoundingClientRect();ph.style.setProperty('--zp',Math.min(1,Math.max(0,-r.top/r.height)));};addEventListener('scroll',z,{passive:true});z();})();
// productpagina: "Zo werkt het" – stap volgt het scrollen
(()=>{const s=document.querySelector('.pverhaal');if(!s)return;const n=s.querySelectorAll('.pv-tekst li').length,bs=s.querySelectorAll('.pv-balk b');
  const z=()=>{const r=s.getBoundingClientRect(),h=s.offsetHeight-innerHeight,p=Math.min(.9999,Math.max(0,-r.top/h)),i=Math.floor(p*n);
    if(s.dataset.stap!=i)s.dataset.stap=i;bs.forEach((b,j)=>b.style.setProperty('--v',(Math.min(1,Math.max(0,p*n-j))*100)+'%'));};
  addEventListener('scroll',z,{passive:true});addEventListener('resize',z);z();})();
// telling: klik naar bol of andere site (alleen als Umami geladen is, op de echte site)
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.host===location.host||!window.umami)return;umami.track('uitgaande klik',{naar:a.host,pagina:location.pathname});},true);
// weggever: dag van vandaag, afvinken (alleen in je eigen browser, per week), printen
(()=>{const lijst=document.querySelector('.spiek-week');if(!lijst)return;const nu=new Date(),dow=nu.getDay(),ma=new Date(nu);ma.setDate(nu.getDate()-((dow+6)%7));
  const sleutel='glans-week-'+ma.toISOString().slice(0,10);let bewaard={};try{bewaard=JSON.parse(localStorage.getItem(sleutel)||'{}')}catch(e){}
  const li=[...lijst.children],sc=document.querySelector('.spiek-score b'),balk=document.querySelector('.spiek-balk i');
  const tel=()=>{const n=li.filter(l=>l.querySelector('input').checked).length;if(sc)sc.textContent=n;if(balk)balk.style.width=(n/li.length*100)+'%';};
  li.forEach((l,i)=>{const cb=l.querySelector('input');if(+l.dataset.dag===dow)l.classList.add('vandaag');cb.checked=!!bewaard[i];l.classList.toggle('klaar',cb.checked);
    cb.addEventListener('change',()=>{l.classList.toggle('klaar',cb.checked);bewaard[i]=cb.checked;try{localStorage.setItem(sleutel,JSON.stringify(bewaard))}catch(e){}tel();});});tel();
  const p=document.querySelector('.spiek-print');if(p)p.addEventListener('click',()=>print());})();
// productvideo van bol: pas laden na een klik (snel en privacyvriendelijk)
document.querySelectorAll('.pvid-box').forEach(b=>b.addEventListener('click',()=>{const src='https://media.s-bol.com/'+b.dataset.vid+'/playlist.m3u8',v=document.createElement('video');
  v.controls=true;v.playsInline=true;v.poster=b.querySelector('img').src;b.replaceWith(v);const speel=()=>v.play().catch(()=>{});
  if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=src;speel();return;}
  const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js';sc.onload=()=>{const h=new Hls();h.loadSource(src);h.attachMedia(v);h.on(Hls.Events.MANIFEST_PARSED,speel);};document.head.appendChild(sc);},{once:true}));
