'use strict';
const $ = (selector,root = document)=>root.querySelector(selector);
const $$ = (selector,root = document)=>[...root.querySelectorAll(selector)];
const masthead=$('.masthead'), menu=$('.menu'), hero=$('.hero'), stage=$('.hero-video'), show=$('video',stage);
const scrub=$('#seek'), pin=$('.timeline'), start=$('#watch'), toggle=$('#togglePlay'), sound=$('#soundToggle');
const full=$('#cinema'), screen=$('video',full), brief=$('#brief'), select=$('#format'), ack=$('#status'), manual=$('#manual');
const info = {
  pace:{name:'Pace Run Club',line:'Vertical reel · Kinetic type',ask:'Reels & Shorts'},
  north:{name:'Beyond the Fjord',line:'YouTube intro · Travel imagery and title design',ask:'YouTube video'},
  amber:{name:'Amber',line:'Product ad · Macro details and a fragrance reveal',ask:'Brand or product ad'},
  showreel:{name:'YAVA showreel',line:'Studio montage · Concept edits and motion graphics',ask:'Project enquiry'}
};

function setMenu(on){
  masthead.classList.toggle('open',on);
  menu.setAttribute('aria-expanded',String(on));
  menu.setAttribute('aria-label',on?'Close navigation':'Open navigation');
}
menu.addEventListener('click',()=>setMenu(!masthead.classList.contains('open')));
$$('nav a,.wordmark').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('click',e=>{if(!masthead.contains(e.target))setMenu(false)});
window.matchMedia('(min-width:721px)').addEventListener('change',()=>setMenu(false));

// The last pair of digits in the ruler is a 24 fps frame count.
function paintTime(t){
  const whole=Math.floor(t);
  $('.now').textContent=[Math.floor(whole/60),whole%60,Math.floor((t-whole)*24+.00001)%24].map(n=>String(n).padStart(2,'0')).join(':');
  pin.style.setProperty('--progress',Math.min(100,t/16*100)+'%');
  scrub.value=String(t);
  scrub.setAttribute('aria-valuetext',t.toFixed(1)+' seconds of 16');
}
function playing(on){
  hero.classList.toggle('is-playing',on);
  $('use',toggle).setAttribute('href',on?'#pause':'#play');
  toggle.setAttribute('aria-label',on?'Pause showreel':'Play studio showreel');
}
let previous,frameReq;
function advance(){
  paintTime(show.currentTime);
  if(!show.paused)frameReq=requestAnimationFrame(advance);
}
function enterReel(){
  if(!stage.hidden)return;
  previous=document.activeElement;
  setMenu(false);
  stage.hidden=false;
  document.body.classList.add('screening');
  if(previous===start) toggle.focus({preventScroll:true});
  if(hero.getBoundingClientRect().top<-36)hero.scrollIntoView({behavior:'instant',block:'start'});
}
function exitReel(focus=true){
  if(stage.hidden)return;
  show.pause();
  stage.hidden=true;
  document.body.classList.remove('screening');
  if(show.readyState)show.currentTime=0;
  playing(false);paintTime(0);
  if(focus&&previous?.focus)previous.focus({preventScroll:true});
}
async function toggleReel(){
  if(!show.paused){show.pause();return}
  enterReel();
  if(show.ended||show.currentTime>=15.98)show.currentTime=0;
  try{await show.play()}catch(error){if(error.name==='NotSupportedError')$('.video-error').hidden=false}
}
show.addEventListener('play',()=>{playing(true);cancelAnimationFrame(frameReq);advance()});
show.addEventListener('pause',()=>{playing(false);cancelAnimationFrame(frameReq);if(!stage.hidden)paintTime(show.currentTime)});
show.addEventListener('ended',()=>exitReel());
show.addEventListener('error',()=>{$('.video-error').hidden=false;$('.bigplay').hidden=true});
[show,toggle,start,$('.bigplay')].forEach(el=>el.addEventListener('click',toggleReel));
$('.close-video').addEventListener('click',()=>exitReel());
let resume=false;
scrub.addEventListener('pointerdown',()=>{resume=!show.paused;show.pause()});
scrub.addEventListener('input',()=>{
  enterReel();
  const value=Number(scrub.value);
  show.currentTime=Math.min(15.958,value);
  paintTime(value);
});
scrub.addEventListener('change',()=>{if(resume&&show.paused)toggleReel();resume=false});
scrub.addEventListener('pointercancel',()=>{resume=false});
function syncMute(muted){
  show.muted=muted;
  $('use',sound).setAttribute('href',muted?'#muted':'#sound');
  sound.setAttribute('aria-label',muted?'Unmute showreel':'Mute showreel');
  sound.setAttribute('aria-pressed',String(muted));
}
sound.addEventListener('click',()=>syncMute(!show.muted));
document.addEventListener('keydown',e=>{
  if(full.open||brief.open)return;
  if(e.key==='Escape'){
    if(masthead.classList.contains('open')){setMenu(false);menu.focus()}
    else exitReel();
  }
  if(!stage.hidden&&e.code==='Space'&&!e.target.closest('button,a,input,textarea,select')){
    e.preventDefault();toggleReel();
  }
});
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&!stage.hidden)exitReel(false)}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden){show.pause();screen.pause()}});

$$('.filters button').forEach(button=>button.addEventListener('click',()=>{
  const group=button.dataset.genre;
  $$('.filters button').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  $('.cuts').classList.toggle('filtered',group!=='all');
  $$('.film').forEach(film=>{film.hidden=group!=='all'&&group!==film.dataset.group});
}));
function openFilm(key,time=0){
  exitReel(false);
  const data=info[key];
  full.classList.toggle('portrait',key==='pace');
  $('#filmTitle').textContent=data.name;
  $('#filmDetail').textContent=data.line;
  $('[data-project]',full).dataset.project=data.ask;
  screen.setAttribute('aria-label',data.name+', '+data.line+', with instrumental music');
  screen.poster='assets/'+({pace:'cut-0',north:'cut-3',amber:'cut-6',showreel:'apex'})[key]+'.webp';
  screen.src='assets/'+key+'.mp4';
  screen.muted=show.muted;
  if(time>0)screen.currentTime=time;
  full.showModal();
  screen.play().catch(()=>{});
}
$$('.film').forEach(film=>film.addEventListener('click',()=>openFilm(film.dataset.film)));
$('#expandPlayer').addEventListener('click',()=>openFilm('showreel',show.currentTime));
full.addEventListener('close',()=>{
  syncMute(screen.muted);
  screen.pause();screen.removeAttribute('src');screen.load();
});
$$('dialog').forEach(dialog=>{
  $('.dismiss',dialog).addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
});

function updateForm(){
  const trial=select.value.startsWith('Trial');
  $('.hint',brief).hidden=!trial;
  $('#briefTitle').innerHTML=(trial?'Try a reel':'Start a project')+'<span>.</span>';
  ack.textContent='';manual.hidden=true;
}
$$('[data-project]').forEach(b=>b.addEventListener('click',()=>{
  setMenu(false);
  if(full.open)full.close();
  exitReel(false);
  select.value=b.dataset.project;
  updateForm();
  brief.showModal();
}));
select.addEventListener('change',updateForm);
$('#notes').addEventListener('input',()=>{ack.textContent='';manual.hidden=true});
const email=$('.contact').getAttribute('href').slice(7);
function draft(){
  const title='YAVA | '+select.value;
  const message=select.value.startsWith('Trial')?'I’d like to try one $20 reel. Please send me the next steps.':
    'I’d like a quote for '+({'Project enquiry':'a video editing project','Reels & Shorts':'social videos','YouTube video':'a YouTube edit','Brand or product ad':'a brand or product ad','Monthly editing':'recurring monthly editing'})[select.value]+'.';
  const notes=$('#notes').value.trim();
  return {title,body:['Hi YAVA,',message,notes,'Thank you!'].filter(Boolean).join('\n\n')};
}
$('#briefForm').addEventListener('submit',e=>{
  e.preventDefault();
  const {title,body}=draft();
  window.location.href='mailto:'+email+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);
  ack.textContent='If your email app didn’t open, use Copy brief and paste it into a new email.';
});
$('.copy').addEventListener('click',async()=>{
  const {title,body}=draft();
  const text=title+'\n\n'+body;
  try{
    await navigator.clipboard.writeText(text);
    ack.textContent='Brief copied. Paste it into an email to YAVA.';
  }catch{
    manual.hidden=false;
    manual.value=text;manual.select();
    ack.textContent='Copy the selected text and paste it into your email.';
  }
});
