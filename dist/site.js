'use strict';
const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function read(key,session=false){try{return JSON.parse((session?sessionStorage:localStorage).getItem(key));}catch{return null}}
function save(key,value,session=false){try{(session?sessionStorage:localStorage).setItem(key,JSON.stringify(value));return true}catch{return false}}
function track(event,kind=''){const list=read('sb-events',true)||[];save('sb-events',[...list.slice(-99),{event,kind}],true)}
function download(name,record){const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
const menu=$('.mobile-menu'), navLinks=$('#navlinks'), header=$('.nav');
function closeNav(){
 navLinks.querySelectorAll('details[open]').forEach(el=>el.open=false);
 navLinks.classList.remove('open');
 menu.setAttribute('aria-expanded','false');
}
menu.onclick=()=>{
 if(menu.getAttribute('aria-expanded')==='true')closeNav();
 else{navLinks.classList.add('open');menu.setAttribute('aria-expanded','true')}
};
document.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!header.contains(e.target)||link?.closest('#navlinks'))closeNav();
 if(link?.pathname==='/pilot/')track('pilot_cta');
});
header.addEventListener('focusout',e=>{
 if(e.relatedTarget&&!header.contains(e.relatedTarget))closeNav();
 const panel=e.target.closest('details');
 if(panel&&e.relatedTarget&&!panel.contains(e.relatedTarget))panel.open=false;
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const panel=navLinks.querySelector('details[open]');
 if(panel){panel.open=false;panel.querySelector('summary').focus()}
 else if(navLinks.classList.contains('open')){closeNav();menu.focus()}
});
matchMedia('(max-width:950px)').addEventListener('change', closeNav);
if(!reduced&&'IntersectionObserver' in window){
 const ink=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){target.classList.add('ink-reveal');ink.unobserve(target)}
 },{threshold:.1});
 document.querySelectorAll('.publisher,.archive-window,.chapter:has(.score)').forEach(el=>ink.observe(el));
}
if(location.pathname.startsWith('/products/'))track('offer_view',location.pathname.split('/')[2]||'suite');
let lenis;
function loadMotion(){
 if(reduced||!$('.frontispiece'))return;
 const scripts=['/assets/gsap.min.js','/assets/ScrollTrigger.min.js','/assets/lenis.min.js','/motion.js'];
 for(const src of scripts){const el=document.createElement('script');el.src=src;el.async=false;document.head.appendChild(el)}
}
if($('.frontispiece'))window.addEventListener('scroll',loadMotion,{once:true,passive:true});
else if(!reduced&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   entry.target.animate([{transform:'translateY(12px)'},{transform:'translateY(0)'}],{duration:400,easing:'ease-out'});
   reveal.unobserve(entry.target);
  }
 });
 document.querySelectorAll('.chapter-head,.subart,.score,.reading article').forEach(el=>reveal.observe(el));
}
const lab=$('.ai-lab');
if(lab){
 const controls=Array.from(lab.querySelectorAll('.step-select')),panels=Array.from(lab.querySelectorAll('.evidence-panel'));
 const tabs=lab.querySelector('.step-controls');
 const deck=document.createElement('div'), track=document.createElement('div');
 track.className='stage-track';deck.className='stage-deck';
 tabs.before(track);track.append(deck);deck.append(tabs,...panels);
 lab.classList.add('enhanced','pinned-stages');
 const header=document.querySelector('.nav');
 let active=-1, pending=false;
 const stride=()=>Math.round(Math.max(240,Math.min(innerHeight*.45,420)));
 function setStage(index){
  if(active===index)return;
  active=index;
  controls.forEach((control,i)=>{
   control.setAttribute('aria-pressed',String(i===index));
   panels[i].hidden=i!==index;
   if(i===index)panels[i].scrollTop=0;
  });
 }
 function sync(){
  pending=false;
  const distance=header.offsetHeight-track.getBoundingClientRect().top;
  setStage(Math.max(0,Math.min(3,Math.floor(distance/stride()))));
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(sync)}}
 function layout(){
  track.style.setProperty('--stage-travel',stride()*4+'px');
  sync();
 }
 function jump(index){
  const position=scrollY+track.getBoundingClientRect().top-header.offsetHeight+(index+.25)*stride();
  if(lenis)lenis.scrollTo(position,{immediate:true});
  else window.scrollTo({top:position,behavior:'instant'});
  setStage(index);
 }
 controls.forEach((control,i)=>{
  control.onclick=()=>jump(i);
  control.onkeydown=e=>{
   const next={ArrowRight:(i+1)%4,ArrowLeft:(i+3)%4,Home:0,End:3}[e.key];
   if(next===undefined)return;
   e.preventDefault();controls[next].focus({preventScroll:true});jump(next);
  };
 });
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',layout);
 document.fonts.ready.then(layout);
 layout();
}
document.querySelectorAll('.inquiry').forEach(f=>{
 const key='sb-draft-'+f.dataset.kind,restore=read(key);
 if(restore){for(const [k,v] of Object.entries(restore)){const el=f.elements.namedItem(k);if(!el)continue;if(el.type==='checkbox')el.checked=!!v;else el.value=v}f.querySelector('[data-download]').hidden=false}
 f.onsubmit=e=>{e.preventDefault();const vals=Object.fromEntries(new FormData(f));vals.consent=f.elements.consent.checked;const ok=save(key,vals);f.querySelector('output').textContent=ok?'Draft saved on this device. No inquiry has been sent.':'Local saving is unavailable. Download your draft instead.';f.querySelector('[data-download]').hidden=false;track('draft_prepared',f.dataset.kind)};
 f.querySelector('[data-download]').onclick=()=>{if(!f.reportValidity())return;download('SyllabusBridge-'+f.dataset.kind+'-draft.json',{...Object.fromEntries(new FormData(f)),consent:f.elements.consent.checked,status:'Draft · not submitted'})}
});
if($('#case'))setupCase();
async function setupCase(){
 const id=$('#case').dataset.case,key='sb-review-'+id;track('demo_start','case');let review=read(key)||{};
 const first=id==='CE-017',label='DEMO · SIMULATED DATA';
 function update(){
  if(!first)return;
  const lab=$('#target').value==='210';$('#finding').textContent=lab?'Proposed finding · AQ25 §3 explicitly removes the supervised lab required by RU-LAB §2.':'Proposed finding · AQ25 supports topics and teaching hours. Four quarter credits convert to 2⅔ semester credits under RU-CONV §4. The three-credit award remains with the registrar.';
  $('#review').hidden=!lab;$('#route').hidden=!!review.routed;$('#decision').hidden=!review.routed;
  $('#localhistory').textContent=review.action?review.date+' · '+review.action+' · Fall 2025 only. '+review.rationale:review.routed?'Fall 2025 lab change routed to statistics faculty. Awaiting decision.':'Fall 2025 · Awaiting faculty referral.';
  if(review.action){$('#decision').elements.action.value=review.action;$('#decision').elements.rationale.value=review.rationale}
 }
 if(first){$('#target').onchange=update;$('#route').onclick=()=>{review.routed=true;save(key,review);track('reviewer_interaction','route');update();$('#decision select').focus()};
 $('#decision').onsubmit=e=>{e.preventDefault();const f=e.target;review={routed:true,action:f.elements.action.value,rationale:f.elements.rationale.value.trim(),date:new Date().toISOString().slice(0,10)};if(!review.rationale)return;save(key,review);track('reviewer_interaction','disposition');$('#message').textContent='Decision saved in this demo.';$('#exportstatus').textContent='Export status · Updated record ready';update()};
 $('#reset').onclick=()=>{if(confirm('Restore the original CE-017 review?')){review={};save(key,review);$('#decision').reset();$('#exportstatus').textContent='Export status · Ready';$('#message').textContent='Original review restored.';update()}};update()}
 $('#export').onclick=async()=>{try{
  const date=new Date().toISOString().slice(0,10);let r;
  if(first){const res=await fetch('/assets/case.json');if(!res.ok)throw Error();r=await res.json();r.history=[];const finding=r.findings[0];finding.local_decision=null;finding.review_status=review.routed?'awaiting faculty':'awaiting referral';
   if(review.routed)r.history.push({role:'evaluator',action:'routed the Fall 2025 lab change to faculty'});
   if(review.action){finding.local_decision={action:review.action,scope:'Fall 2025 only',rationale:review.rationale,recorded_on:review.date,posting_status:'demo only'};finding.review_status=review.action==='Leave open'?'awaiting faculty':'faculty reviewed';r.history.push({role:'faculty',action:review.action,recorded_on:review.date,rationale:review.rationale})}
   r.assigned_reviewer=review.action&&review.action!=='Leave open'?'registrar':review.routed?'statistics faculty':'transfer evaluator';r.next_action=review.action&&review.action!=='Leave open'?'Resolve the STA 205 unit shortfall.':review.routed?'Review the lab change.':'Route the changed lab to faculty.';
  }else r={schema_version:'1.0',fictional:true,label,case_id:id,case_status:'open',assigned_reviewer:'transfer-credit evaluator',sources:[{id:'AQ26',date:'2026-01-08',anchor:'p. 2 §3',passage:'See Appendix L for the supervised practical schedule.'},{id:'RU-LAB',date:'2024-07-10',anchor:'p. 1 §2',required_supervised_hours:12}],proposed_finding:'Insufficient evidence',open_gap:'Appendix L missing',reviewed_decision:null,next_action:'Request dated Appendix L.'};
  r.export={status:'exported',date,label};download(id+'-simulated-data.json',r);$('#exportstatus').textContent='Export status · Fictional record downloaded';track('reviewer_interaction','export')
 }catch{$('#message').textContent='The example record could not load. Try the export again.'}}
}
