(()=>{'use strict';const data=window.PORTFOLIO,ids=Object.keys(data),main=document.querySelector('#main'),menu=document.querySelector('#menu'),menuBtn=document.querySelector('#menuBtn'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};let frame=0,dispose=()=>{},returnScroll=0,angle=.15,tilt=-.12,fromSphere=false,pending=null;
const meta={ 'burger-bay':{n:'01',type:'BURGER RESTAURANT',tag:'Built to make you hungry.',desc:'An unapologetically bold visual direction built around mouthwatering food photography, expressive typography, and high-impact restaurant content.',brand:'#a32d0b',ink:'#fff2e1',paper:'#f6eee3',colors:['#ad2b0a','#f8e9d2','#272322'],pair:[14,17],thinking:'A warm, unmistakable color system connects indulgent product photography, bold type and promotional storytelling. Each creative is designed to feel recognizably Burger Bay, whether it is a signature burger, a combo or a side.'},'celeste-pizza':{n:'02',type:'PIZZA & PASTA',tag:'An appetite for the extraordinary.',desc:'An editorial social identity that brings together rich food imagery, considered typography, and a distinctive visual language inspired by the warmth of Italian dining.',brand:'#651e2b',ink:'#fff1df',paper:'#f7efe2',colors:['#6a2230','#f7efe2','#c4a67f'],pair:[11,10],thinking:'Rich burgundy and ivory, expressive editorial headlines and close-up food imagery create a distinctive rhythm. Product launches, pasta dishes and pizza promotions belong to one coherent visual world.'},'loka-coffee':{n:'03',type:'COFFEEHOUSE',tag:'A little more than coffee.',desc:'An inviting café identity designed to turn everyday coffee moments into a recognizable and cohesive social experience.',brand:'#076b70',ink:'#f9f0dc',paper:'#f3eee3',colors:['#076b70','#f3eee3','#83b5b7'],pair:[38,19],thinking:'Teal and cream carry the identity from takeaway cups and pastry promotions to packaging and lifestyle scenes. The result is a feed direction with enough variation to remain interesting and enough consistency to feel like one brand.'}};
const cap=[['Social media creative','Scroll-stopping visuals designed around your restaurant’s identity.'],['Brand identity & visual systems','Distinctive visual direction that helps customers recognize your brand.'],['Promotional campaigns','Creative assets for new launches, menu items, seasonal specials, and offers.'],['Instagram feed direction','Cohesive content systems that make your restaurant’s social presence feel intentional.'],['Short-form creative direction','Concepts and retention-focused editing approaches for food and hospitality content.']],process=[['Discover','Understand your restaurant, audience, personality and commercial priorities.'],['Define','Build a visual direction that reflects what makes the brand worth remembering.'],['Create','Develop food-focused content, campaigns and social visuals with consistency and care.'],['Refine','Adapt the creative direction through feedback and future content needs.']];
const backHome=()=>`<a href="#/" class="back-home" data-home-back><span aria-hidden="true">←</span> Back to home</a>`,link=(url,txt)=>`<a class="textlink" href="#/${url}">${txt} <span aria-hidden="true">↗</span></a>`, art=(id,n)=>data[id].posters.find(x=>x.id===n),pic=(a,cls='',lazy=true)=>`<img class="${cls}" src="${a.src}" alt="${a.label}" ${lazy?'loading="lazy"':'fetchpriority="high"'} width="${a.width}" height="${a.height}">`,foot=()=>`<footer class="footer"><a class="wordmark" href="#/" aria-label="After Hours home"><img class="wordmark-logo" src="assets/after-hours-logo.png" alt="After Hours" width="1221" height="416"></a><span class="micro">Independent restaurant creative concepts · © ${new Date().getFullYear()} After Hours</span><a href="#/contact" class="micro">Start a conversation ↗</a></footer>`,cta=()=>`<section class="shell cta section-rule"><span class="micro eyebrow">04 / The next chapter</span><h2 class="display" style="margin-top:28px">Your food looks good.<br><em>Let's make your brand look unforgettable.</em></h2><p>Tell us about your restaurant. We'll talk about what its next creative chapter could look like.</p>${link('contact',"Let's talk about your restaurant")}${link('work','Explore the work again')}</section>`, work=(heading=true)=>`<section class="shell section-rule" id="selected-work">${heading?`<div class="split-heading"><span class="micro eyebrow">01 / Selected work<br>Independent concept studies</span><div><h2 class="display">Made to be <em>remembered.</em></h2><p class="introtext">Three different restaurants. Three distinct visual identities. One approach: creative that feels unmistakably yours.</p></div></div>`:''}<div class="work-list">${ids.map(id=>{let p=data[id],m=meta[id];return `<article class="work-item"><div class="work-info"><span class="micro">${m.n} / ${m.type} · Concept study</span><h3>${p.name}</h3><p>${m.tag} ${m.desc}</p>${link('work/'+id,'Explore project')}</div><a class="work-visual ${heading?'logo-composition':''}" style="--brand:${m.brand}" href="#/work/${id}" aria-label="Explore ${p.name}"><div class="work-art-stack">${m.pair.map(n=>pic(art(id,n))).join('')}</div>${heading?`<div class="home-logo ${id}">${pic(p.logo,'brand-logo')}</div>`:''}<span class="visual-index micro">${m.n} / CREATIVE CONCEPT</span><span class="visual-arrow" aria-hidden="true">↗</span></a></article>`}).join('')}</div></section>`,belief=(visual=false)=>`<section class="shell statement section-rule ${visual?'statement-visual':''}"><div class="statement-copy"><span class="micro eyebrow">02 / What we believe</span><h2 class="display" style="margin-top:30px">Good food deserves<br><em>great creative.</em></h2><p class="introtext">People experience your restaurant long before they walk through the door. They discover it through an image, a post, a recommendation, or a moment in their feed. We create the visuals that make that first impression count.</p>${link('studio','Get to know the studio')}</div>${visual?`<div class="statement-art" aria-hidden="true">${pic(art('celeste-pizza',12))}${pic(art('burger-bay',16))}${pic(art('loka-coffee',38))}</div>`:''}</section>`,caps=()=>`<section class="shell section-rule capabilities"><div><span class="micro eyebrow">03 / What we do</span><h2 class="display" style="margin-top:30px">Your brand.<br><em>A better first impression.</em></h2></div><div>${cap.map((c,i)=>`<article class="cap-row"><span class="micro">0${i+1}</span><div><h3>${c[0]}</h3><p>${c[1]}</p></div></article>`).join('')}</div></section>`,brandFilm=()=>`<section class="shell section-rule film-section" id="brand-film"><div class="film-copy"><span class="micro eyebrow">AFTER HOURS / BRAND FILM</span><h2 class="display" style="margin-top:26px">Built to move.<br><em>Made to stay.</em></h2><p class="introtext">From typography to tactile motion—a glimpse into the rhythm, energy, and visual language behind After Hours.</p>${link('films','Explore our films')}<div class="reel-controls"><button type="button" class="reel-btn" data-mute-toggle aria-pressed="false">Sound: Off</button><button type="button" class="reel-btn" data-play-toggle aria-pressed="false">Play</button></div></div><div class="reel-stage"><div class="reel-frame"><video data-src="assets/videos/after-hours-brand-film.mp4" poster="assets/videos/posters/after-hours-brand-film.webp" muted loop playsinline preload="none" aria-label="After Hours brand film"></video><span class="reel-badge micro">01 / BRAND FILM · LOOP</span><p class="film-error reel-error" hidden role="status">Playback unavailable. <a href="assets/videos/after-hours-brand-film.mp4">Open the film ↗</a></p></div></div></section>`,steps=()=>`<section class="shell section-rule process-section"><span class="micro eyebrow">Our approach</span><h2 class="display" style="margin-top:26px">From first idea<br><em>to final post.</em></h2><div class="process-grid">${process.map((p,i)=>`<article><span class="micro">0${i+1}</span><h3>${p[0]}</h3><p>${p[1]}</p></article>`).join('')}</div></section>`;
function home(){main.innerHTML=`<section class="intro" aria-label="From attention to appetite"><div class="stage"><div class="optical-depth" aria-hidden="true"></div><div class="optical" aria-hidden="true"><img class="eye" src="assets/eye.webp" alt="" fetchpriority="high"><img class="coffee" src="assets/coffee.webp" alt=""></div><div class="stage-vignette"></div><div class="opening-copy"><span class="micro eyebrow">AFTER HOURS / FROM ATTENTION TO APPETITE</span><h1>Make them look.<br><em>Make them crave.</em></h1><p>Creative direction & social media design for restaurants worth discovering.</p></div><div class="scene-counter"><span class="micro" id="scene-label">01 / THE ENCOUNTER</span><div class="scrollline" aria-hidden="true"></div><button class="skip-intro">SKIP TO WORK ↗</button></div><div class="phase-copy"><span>Good food gets noticed.<br><em>Great creative makes it unforgettable.</em></span></div><div class="sphere-scene" aria-label="Interactive portfolio sphere"><div class="sphere-field"></div><div class="sphere-title"><span class="micro">AFTER HOURS / THE CREATIVE UNIVERSE</span><h2>We make them look.<br><em>And keep them craving.</em></h2></div><div class="sphere-hover micro" aria-live="polite">DRAG TO EXPLORE / SELECT A PROJECT</div><div class="sphere-mobile"><button data-spin="-1" aria-label="Rotate left">←</button><button data-spin="1" aria-label="Rotate right">→</button></div><div class="sphere-bottom"><p>Independent creative concepts exploring how restaurant brands can stand out through content, identity and visual storytelling.</p><span class="sphere-scroll micro" aria-hidden="true">CONTINUE SCROLLING ↓</span></div></div></div></section>${work()}${brandFilm()}${belief(true)}${caps()}${steps()}${cta()}${foot()}`;initSphere();}
function initSphere(){const intro=main.querySelector('.intro'),stage=intro.querySelector('.stage'),eye=stage.querySelector('.eye'),coffee=stage.querySelector('.coffee'),world=stage.querySelector('.optical-depth'),optical=stage.querySelector('.optical'),opening=stage.querySelector('.opening-copy'),counter=stage.querySelector('.scene-counter'),phase=stage.querySelector('.phase-copy'),sphere=stage.querySelector('.sphere-scene'),field=sphere.querySelector('.sphere-field'),title=sphere.querySelector('.sphere-title'),label=stage.querySelector('#scene-label'),hover=sphere.querySelector('.sphere-hover');let cards=[],drag=false,moved=false,lastX=0,lastY=0,targetAngle=angle,targetTilt=tilt,lastT=0,active=false,visible=true,p=0;const rings=[{lat:-1.10,n:5},{lat:-.57,n:8},{lat:0,n:10},{lat:.57,n:8},{lat:1.10,n:5}];let i=0;let pool=[];for(let k=0;k<12;k++)for(const id of ids){let a=data[id].posters[k%data[id].posters.length];pool.push({id,a})}for(const ring of rings){for(let k=0;k<ring.n;k++){const {id,a}=pool[i%pool.length];let b=document.createElement('button');b.className='sphere-card';b.type='button';b.setAttribute('aria-label',`View ${data[id].name}: ${a.label}`);b.innerHTML=`<img src="${a.thumb}" alt="" width="${a.width}" height="${a.height}" loading="lazy">`;b.addEventListener('pointerenter',()=>{hover.textContent=data[id].name+' / '+a.label;});b.addEventListener('pointerleave',()=>{hover.textContent='DRAG TO EXPLORE / SELECT A PROJECT'});b.addEventListener('click',()=>{if(moved)return;returnScroll=window.scrollY;fromSphere=true;openProject(id,a.src,b.getBoundingClientRect())});field.append(b);cards.push({b,a,lat:ring.lat,lon:k/ring.n*Math.PI*2+(i%3)*.055});i++}}let targetP=0,progressReady=false;function updateProgress(){let max=intro.offsetHeight-stage.offsetHeight;targetP=reduce.matches?1:clamp(-intro.getBoundingClientRect().top/Math.max(1,max));visible=intro.getBoundingClientRect().bottom>0&&intro.getBoundingClientRect().top<innerHeight;if(!progressReady||reduce.matches||!visible){p=targetP;progressReady=true;renderProgress();}}
function renderProgress(){active=p>.72;let e=smooth(.08,.40,p),match=smooth(.34,.49,p),pull=smooth(.46,.59,p),dive=smooth(.64,.80,p),reveal=smooth(.72,.94,p);let es=Math.max(innerWidth/1536,stage.clientHeight/464),cs=innerWidth<=800?Math.min(innerWidth/1500,stage.clientHeight/1000):Math.max(innerWidth/1500,stage.clientHeight/1000);let pupil=49*es,coffeeRadius=280*cs,zoom=Math.max(2.7,coffeeRadius*1.42/pupil);let initialCoffee=clamp(pupil*zoom/coffeeRadius,1.2,7.5);eye.style.transform=`scale(${1+e*(zoom-1)})`;eye.style.opacity=1-match;coffee.style.opacity=match;coffee.style.transform=`scale(${initialCoffee+(1-initialCoffee)*pull+dive*3.4})`;coffee.style.clipPath=`circle(${12+match*105}% at 50% 50%)`;world.style.opacity=1;optical.style.opacity=1-reveal;stage.style.setProperty('--edge-fade',String(1-smooth(.08,.26,p)));opening.style.opacity=1-smooth(.03,.17,p);opening.style.transform=`translate3d(0,${(-18*smooth(.03,.17,p)).toFixed(2)}px,0)`;counter.style.opacity=1-smooth(.64,.78,p);counter.style.pointerEvents=p>.73?'none':'auto';counter.classList.toggle('on-coffee',(p>.18&&p<.43)||p>.70);counter.classList.toggle('coffee-pull',p>.53&&p<.64);phase.style.opacity=smooth(.53,.59,p)*(1-smooth(.63,.71,p));sphere.style.opacity=reduce.matches?1:reveal;sphere.style.visibility=active?'visible':'hidden';sphere.inert=!active;label.textContent=p<.25?'01 / THE ENCOUNTER':p<.49?'02 / THE MATCH CUT':p<.73?'03 / A MOMENT OF TASTE':'04 / THE REVEAL';title.style.opacity=reduce.matches?1:smooth(.83,.98,p);}

let lastW=innerWidth,lastH=stage.clientHeight;
function ensureLoop(){if(!frame){lastT=performance.now();frame=requestAnimationFrame(draw);}}
function draw(t){frame=0;let dt=Math.min(.04,(t-lastT)/1000||.016);lastT=t;if(visible&&Math.abs(targetP-p)>.00005){p+=(targetP-p)*(1-Math.exp(-dt*12));if(Math.abs(targetP-p)<.0003)p=targetP;renderProgress()}if(active&&visible){if(!drag&&!reduce.matches&&!document.hidden&&!menuOpen())targetAngle+=dt*.105;angle+=(targetAngle-angle)*.10;tilt+=(targetTilt-tilt)*.10;let w=field.clientWidth,h=field.clientHeight,R=Math.min(w*.38,h*.395),mobile=w<800,cardW=R*(mobile?.35:.31),cx=0,cy=mobile?-h*.035:0;for(const c of cards){let lon=c.lon+angle,x=Math.sin(lon)*Math.cos(c.lat),z=Math.cos(lon)*Math.cos(c.lat),y=Math.sin(c.lat),yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt),scale=1/(1-zz*.25),xx=x*R*scale+cx,yp=yy*R*scale+cy,width=cardW*scale,hei=width*c.a.height/c.a.width;let yaw=Math.atan2(x,zz)*180/Math.PI, pitch=-Math.asin(clamp(yy,-1,1))*180/Math.PI;c.b.style.width=width+'px';c.b.style.height=hei+'px';c.b.style.zIndex=Math.round((zz+1)*200);c.b.style.transform=`translate3d(${xx-width/2}px,${yp-hei/2}px,0) perspective(600px) rotateY(${clamp(yaw,-82,82)}deg) rotateX(${clamp(pitch,-55,55)}deg)`;c.b.style.opacity=zz<-.15? .15+Math.max(0,zz+.9)*.15:Math.min(1,.52+zz*.48);c.b.style.filter=`brightness(${zz<0?.75:.88+zz*.12})`;c.b.style.pointerEvents=zz<-.15?'none':'auto';c.b.tabIndex=zz<-.15?-1:0;}}if(visible||Math.abs(targetP-p)>.0003)frame=requestAnimationFrame(draw);}
const onScroll=()=>{updateProgress();if(visible||Math.abs(targetP-p)>.0003)ensureLoop();};
const onResize=()=>{const w=innerWidth,h=stage.clientHeight;if(w===lastW&&Math.abs(h-lastH)<120)return;lastW=w;lastH=h;onScroll();};
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onResize,{passive:true});stage.querySelector('.skip-intro').addEventListener('click',()=>window.scrollTo({top:intro.offsetTop+intro.offsetHeight-stage.offsetHeight,behavior:reduce.matches?'instant':'smooth'}));sphere.querySelectorAll('[data-spin]').forEach(b=>b.onclick=()=>{targetAngle+=Number(b.dataset.spin)*.5;ensureLoop();});field.addEventListener('pointerdown',e=>{drag=true;moved=false;lastX=e.clientX;lastY=e.clientY;ensureLoop();});const move=e=>{if(!drag)return;let dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;targetAngle+=dx*.009;targetTilt=clamp(targetTilt+dy*.005,-.65,.65);lastX=e.clientX;lastY=e.clientY};const up=()=>{drag=false;setTimeout(()=>moved=false,30)};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);updateProgress();if(visible)ensureLoop();dispose=()=>{if(frame){cancelAnimationFrame(frame);frame=0;}window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)};}
function openProject(id,src,rect){if(pending)return;if(reduce.matches){navigate('#/work/'+id);return}const el=document.createElement('div');el.className='route-veil';document.body.append(el);pending=setTimeout(()=>{navigate('#/work/'+id);el.classList.add('veil-out');setTimeout(()=>{el.remove();pending=null},650)},280)}
function project(id){const p=data[id],m=meta[id],prev=ids[(ids.indexOf(id)+ids.length-1)%ids.length],next=ids[(ids.indexOf(id)+1)%ids.length],hero=art(id,p.hero);main.innerHTML=`<section class="project-hero" style="--brand:${m.brand};--project-ink:${m.ink}"><div>${backHome()}<span class="micro">${m.n} / ${m.type} · Independent concept study</span><h1>${m.tag}</h1><p>${m.desc}</p><div class="project-meta"><span>PROJECT<br>${p.name}</span><span>SCOPE<br>Brand direction / Social creative</span></div>${link('work','Back to all work')}</div>${pic(hero,'hero-art',false)}</section><section class="shell project-detail ${id}" style="--paper:${m.paper}"><div class="split-heading"><span class="micro">01 / Brand direction</span><div><h2 class="display">A recognizable <em>visual world.</em></h2><p class="introtext">${m.thinking}</p></div></div><div class="brand-system palette-only"><div><span class="micro">Identity / Color direction</span><div class="swatches">${m.colors.map(c=>`<i style="background:${c}" title="${c}"></i>`).join('')}</div><p style="line-height:1.6;color:#544a45">A cohesive identity built for food-led storytelling, with a visual system that works across product campaigns and everyday social content.</p></div><div class="palette-caption"><span class="micro">${p.name} / Visual language</span><p>One identity.<br>Many ways to tell the story.</p></div></div><div class="split-heading"><span class="micro">02 / Campaign artwork</span><h2 class="display">The work.</h2></div><div class="gallery">${p.posters.map((a,i)=>`<button data-art="${a.src}" data-label="${a.label}">${pic(a)}<span class="micro">${String(i+1).padStart(2,'0')} / ${a.label} ↗</span></button>`).join('')}</div>${id==='celeste-pizza'?`<div class="motion-section"><div class="motion-copy"><span class="micro">03 / Motion creative · Creative example</span><h2 class="display" style="margin-top:20px">Campaigns in <em>motion.</em></h2><p class="introtext">A short-form creative example showing how Celeste Pizza's static campaign posters come alive as tactile, scroll-stopping reel content.</p><div class="reel-controls"><button type="button" class="reel-btn" data-mute-toggle aria-pressed="false">Sound: Off</button><button type="button" class="reel-btn" data-play-toggle aria-pressed="false">Play</button></div></div><div class="reel-stage"><div class="reel-frame"><video data-src="assets/videos/celeste-pizza-reel.mp4" poster="assets/videos/posters/celeste-pizza-reel.webp" muted loop playsinline preload="none" aria-label="Celeste Pizza portfolio motion reel"></video><span class="reel-badge micro">CREATIVE EXAMPLE · LOOP</span><p class="film-error reel-error" hidden role="status">Playback unavailable. <a href="assets/videos/celeste-pizza-reel.mp4">Open the film ↗</a></p></div></div></div>`:''}<div class="feed-section"><div><span class="micro">${id==='celeste-pizza'?'04':'03'} / Instagram concept</span><h2 class="display" style="margin-top:20px">A feed worth <em>stopping for.</em></h2><p class="introtext">A consistent social presence, imagined through a curated mix of food imagery, brand elements and promotional content. Concept visualization only; any visible mockup account figures are illustrative, not measured results.</p></div>${p.feed?pic(p.feed):`<div class="feed-grid" aria-label="Burger Bay concept feed">${p.posters.map(a=>pic(a)).join('')}</div>`}</div></section><section class="shell project-next"><div><span class="micro">Previous project</span><h2><a href="#/work/${prev}">${data[prev].name}</a></h2>${link('work/'+prev,'View project')}</div><div class="right"><span class="micro">Next project</span><h2><a href="#/work/${next}">${data[next].name}</a></h2>${link('work/'+next,'View project')}</div></section><section class="project-return">${backHome()}<button class="textlink" id="backSphere">Return to the creative universe ↗</button></section>${cta()}${foot()}`;main.querySelector('#backSphere').onclick=()=>{fromSphere=true;navigate('#/')};main.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>showArt(b.dataset.art,b.dataset.label));}
function workPage(){main.innerHTML=`<section class="shell page-top">${backHome()}<span class="micro eyebrow">AFTER HOURS / THE ARCHIVE</span><h1 class="display" style="margin-top:28px">Selected <em>work.</em></h1><p class="introtext">Independent concept studies for three distinct food and hospitality brands. An exploration of what restaurant creative can look like.</p>${link('films','Explore our films')}</section>${work(false)}${cta()}${foot()}`;}
function studio(){main.innerHTML=`<section class="shell page-top">${backHome()}<span class="micro eyebrow">AFTER HOURS / THE STUDIO</span><h1 class="display" style="margin-top:28px">Creative for food<br><em>worth discovering.</em></h1><p class="introtext">After Hours is an independent creative studio focused on social media visuals, brand identity and creative direction for restaurants, cafés and hospitality brands.</p></section>${belief()}${caps()}${steps()}<section class="shell section-rule"><span class="micro eyebrow">The possibilities</span><h2 class="display" style="margin-top:25px">Imagine your restaurant <em>looking like this.</em></h2><p class="introtext">Different restaurants. Different personalities. One approach: creative that feels unmistakably yours.</p>${link('work','Explore the concepts')}</section>${cta()}${foot()}`;}
function contact(){main.innerHTML=`<section class="shell page-top contact-layout"><div>${backHome()}<span class="micro eyebrow">AFTER HOURS / CONTACT</span><h1 class="display" style="margin-top:28px">Let's make<br><em>something craveable.</em></h1><p class="introtext">Tell us a little about your restaurant and what you want to create. A better first impression starts here.</p>${link('work','See the work first')}</div><form class="form" id="inquiry" method="post" action="https://api.web3forms.com/submit"><input type="hidden" name="access_key" value="cbf036a5-1fc6-4639-9d8b-f7549a9e92f3"><input type="hidden" name="subject" value="After Hours — Restaurant inquiry"><label>Your name<input name="name" autocomplete="name" required placeholder="Full name"></label><label>Restaurant or business<input name="business" autocomplete="organization" required placeholder="Restaurant name"></label><label>Email<input type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label><label>Website or Instagram (optional)<input name="website" placeholder="Website or profile URL"></label><label>What are you looking for?<select name="service" required><option value="">Select a service</option>${cap.map(c=>`<option>${c[0]}</option>`).join('')}<option>Something else / not sure yet</option></select></label><label>Tell us about your project<textarea name="message" required placeholder="What would you like to create?"></textarea></label><button type="submit" id="submit-inquiry">Send inquiry <span>↗</span></button><div role="status" class="contact-status"></div></form></section>${foot()}`;
  const form = main.querySelector('#inquiry');
  const status = form.querySelector('[role="status"]');
  const submit = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');
      status.textContent = 'Thanks for reaching out. Your inquiry was sent to After Hours.';
      form.reset();
    } catch {
      status.textContent = 'Your inquiry could not be confirmed. Please try again.';
    } finally {
      submit.disabled = false;
    }
  });
}
const light=document.querySelector('#lightbox');function showArt(src,label){light.querySelector('img').src=src;light.querySelector('img').alt=label;light.querySelector('p').textContent=label+' / Independent concept study';light.showModal()}light.querySelector('button').onclick=()=>light.close();light.addEventListener('click',e=>{if(e.target===light)light.close()});function menuOpen(){return !menu.hidden}function setMenu(open){menu.hidden=!open;menuBtn.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);menuBtn.querySelector('span').textContent=open?'CLOSE':'MENU';if(open){pauseAllVideos();menu.querySelector('a').focus();}else{menuBtn.focus({preventScroll:true});resumeVisibleVideos();}}menuBtn.onclick=()=>setMenu(!menuOpen());menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen())setMenu(false);if(e.key==='Tab'&&menuOpen()){let links=[menuBtn,...menu.querySelectorAll('a')],i=links.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();links.at(-1).focus()}else if(!e.shiftKey&&i===links.length-1){e.preventDefault();links[0].focus()}}});
let videoObserver;
const automaticPauses = new WeakSet();
const manualPauses = new WeakSet();
function pausePreview(video) {
  if (video.paused) return;
  automaticPauses.add(video);
  video.pause();
}
function pauseAllVideos() {
  main.querySelectorAll('video').forEach(pausePreview);
}
function resumeVisibleVideos() {
  if (document.hidden || menuOpen() || reduce.matches || navigator.connection?.saveData) return;
  main.querySelectorAll('video[data-in-view]').forEach(video => {
    if (video.paused && video.muted && !manualPauses.has(video)) playReel(video);
  });
}

function syncReelControls(video) {
  const section = video.closest('.film-section, .motion-section');
  if (!section) return;
  const sound = section.querySelector('[data-mute-toggle]');
  const play = section.querySelector('[data-play-toggle]');
  sound.textContent = video.muted ? 'Sound: Off' : 'Sound: On';
  sound.setAttribute('aria-pressed', String(!video.muted));
  play.textContent = video.paused ? 'Play' : 'Pause';
  play.setAttribute('aria-pressed', String(!video.paused));
}

function loadVideo(video) {
  if (video.dataset.src && !video.hasAttribute('src')) video.src = video.dataset.src;
}

function playReel(video) {
  loadVideo(video);
  video.play().catch(() => syncReelControls(video));
}

function observeVideos() {
  const videos = main.querySelectorAll('video');
  if (!videos.length) return;
  if (!('IntersectionObserver' in window)) {
    videos.forEach(loadVideo);
    return;
  }
  videoObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (!main.contains(video)) continue;
      if (entry.isIntersecting) loadVideo(video);
      video.toggleAttribute('data-in-view', entry.intersectionRatio >= .15);
      if (!entry.isIntersecting) pausePreview(video);
    }
    resumeVisibleVideos();
  }, {threshold: [0, .15]});
  videos.forEach(video => videoObserver.observe(video));
}

// Media events do not bubble. Capture once for the lifetime of the router.
main.addEventListener('play', event => {
  const video = event.target;
  if (!(video instanceof HTMLVideoElement) || video.paused) return;
  if (document.hidden || menuOpen()) {
    pausePreview(video);
    return;
  }
  manualPauses.delete(video);
  if (!video.muted) muteOtherVideos(video);
  syncReelControls(video);
}, true);
function muteOtherVideos(active) {
  main.querySelectorAll('video').forEach(video => {
    if (video !== active && !video.muted) video.muted = true;
  });
}
main.addEventListener('pause', event => {
  const video = event.target;
  if (!(video instanceof HTMLVideoElement)) return;
  if (!automaticPauses.delete(video) && video.paused) manualPauses.add(video);
  syncReelControls(video);
}, true);
main.addEventListener('volumechange', event => {
  const video = event.target;
  if (!(video instanceof HTMLVideoElement)) return;
  if (!video.muted) muteOtherVideos(video);
  syncReelControls(video);
}, true);
main.addEventListener('error', event => {
  if (!(event.target instanceof HTMLVideoElement)) return;
  const message = event.target.parentElement.querySelector('.film-error');
  if (message) message.hidden = false;
}, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAllVideos(); else resumeVisibleVideos(); });
window.addEventListener('pagehide', pauseAllVideos);
main.addEventListener('click', event => {
  const jump = event.target.closest('[data-film-jump]');
  if (jump) {
    event.preventDefault();
    const target = document.getElementById(jump.hash.slice(1));
    target.querySelector('h2').focus({preventScroll:true});
    target.scrollIntoView({behavior:reduce.matches ? 'instant' : 'smooth'});
    return;
  }
  const control = event.target.closest('[data-mute-toggle], [data-play-toggle]');
  if (!control) return;
  const video = control.closest('.film-section, .motion-section').querySelector('video');
  if (control.hasAttribute('data-mute-toggle')) {
    video.muted = !video.muted;
    if (!video.muted && video.paused) playReel(video);
  } else if (video.paused) {
    playReel(video);
  } else {
    video.pause();
  }
  syncReelControls(video);
});
document.querySelector('.skiplink').addEventListener('click', event => {
  event.preventDefault();
  main.focus({preventScroll:true});
});

let sectionObserver;
let isFirstRoute = true;
function settleReveal(el) {
  el.dataset.revealed = '1';
  el.classList.add('is-settled');
  el.classList.remove('is-revealed', 'ah-reveal');
}
function triggerReveal(el) {
  if (el.dataset.revealed === '1') return;
  el.dataset.revealed = '1';
  el.classList.add('is-revealed');
  const finish = () => settleReveal(el);
  el.addEventListener('transitionend', finish, {once: true});
  setTimeout(finish, 850);
}
function observeSections() {
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const targets = main.querySelectorAll('.work-item,.statement-art,.capabilities .cap-row,.process-grid article,.gallery button,.feed-section,.palette-only,.project-next,.cta .display,.statement-copy,.film-story,.identity-copy,.film-closing h2');
  const vh = window.innerHeight || 800;
  const pending = [];
  targets.forEach(el => {
    const rect = el.getBoundingClientRect();
    // Already above or inside initial viewport: keep visible immediately with zero flash/jitter
    if (rect.top < vh * 0.94) {
      settleReveal(el);
      return;
    }
    el.classList.add('ah-reveal');
    pending.push(el);
  });
  if (!pending.length) return;
  sectionObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      const el = e.target;
      if (el.dataset.revealed === '1') {
        sectionObserver.unobserve(el);
        continue;
      }
      if (e.isIntersecting) {
        sectionObserver.unobserve(el);
        requestAnimationFrame(() => triggerReveal(el));
      } else if (e.boundingClientRect.top < 0) {
        // Scrolled quickly past on mobile: settle immediately without delayed jitter
        sectionObserver.unobserve(el);
        settleReveal(el);
      }
    }
  }, {threshold: 0.01, rootMargin: '0px 0px -24px 0px'});
  pending.forEach(el => sectionObserver.observe(el));
}
let currentHash = location.hash || '#/';
function normalizeHash(h) {
  if (!h || h === '#' || h === '#/') return '#/';
  return h.startsWith('#/') ? h : (h.startsWith('#') ? '#/' + h.slice(1) : '#/' + h.replace(/^\//, ''));
}
function navigate(h) {
  const next = normalizeHash(h);
  currentHash = next;
  try {
    if (location.hash !== next) history.pushState(null, '', next);
  } catch (_) {
    try { location.hash = next; } catch (__) {}
  }
  route(next);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const href = a.getAttribute('href');
  if (href && (href === '#' || href.startsWith('#/'))) {
    e.preventDefault();
    if (a.closest('[data-home-back]')) { fromSphere = false; returnScroll = 0; }
    navigate(href);
  }
});
function animateMainIn(firstLoad) {
  main.getAnimations().forEach(a => a.cancel());
  if (reduce.matches) {
    main.style.opacity = '';
    return;
  }
  if (firstLoad && document.fonts && document.fonts.status !== 'loaded') {
    main.style.opacity = '0';
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 260))]).then(() => {
      main.style.opacity = '';
      main.animate([{opacity: 0}, {opacity: 1}], {duration: 550, easing: 'cubic-bezier(.22,1,.36,1)'});
    });
    return;
  }
  main.style.opacity = '';
  main.animate([{opacity: 0}, {opacity: 1}], {duration: 480, easing: 'cubic-bezier(.22,1,.36,1)'});
}
function route(forcedHash) {
  sectionObserver?.disconnect();
  videoObserver?.disconnect();
  pauseAllVideos();
  dispose();
  dispose = () => {};
  if (menuOpen()) setMenu(false);
  const activeHash = typeof forcedHash === 'string' ? normalizeHash(forcedHash) : normalizeHash(location.hash || currentHash);
  currentHash = activeHash;
  let path = activeHash.replace(/^#\/?/, '').split('/'), id = path[1];
  if (path[0] === 'work' && data[id]) { project(id); document.title = data[id].name + ' — After Hours'; }
  else if (path[0] === 'work') { workPage(); document.title = 'Selected work — After Hours'; }
  else if (path[0] === 'films') { main.innerHTML = window.renderFilms({backHome, link, foot}); document.title = 'Films — After Hours'; }
  else if (path[0] === 'studio') { studio(); document.title = 'Studio — After Hours'; }
  else if (path[0] === 'contact') { contact(); document.title = 'Contact — After Hours'; }
  else { home(); document.title = 'After Hours — From attention to appetite'; }
  main.className = path[0] === 'films' ? 'subpage films-page page-enter' : path[0] ? 'subpage page-enter' : 'home-page';
  let back = (!path[0] && fromSphere);
  if (back) {
    let intro = main.querySelector('.intro'), stage = main.querySelector('.stage');
    window.scrollTo({top: returnScroll || intro.offsetHeight - stage.offsetHeight, behavior: 'instant'});
    fromSphere = false;
  } else {
    window.scrollTo({top: 0, behavior: 'instant'});
  }
  animateMainIn(isFirstRoute);
  isFirstRoute = false;
  observeSections();
  observeVideos();
  main.focus({preventScroll: true});
}
window.addEventListener('hashchange', () => route(location.hash || '#/'));
route(currentHash);
})();
