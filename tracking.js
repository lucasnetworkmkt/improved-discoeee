import { commerceConfig as c } from './commerce.js';
const key = 'sementinhas-consent-v1';
let consent = null;
try { const saved = JSON.parse(localStorage.getItem(key)); if (saved?.expires > Date.now()) consent = saved.value; } catch {}
const panel = document.querySelector('#consent');
const links = [...document.querySelectorAll('[data-checkout]')];
const base = {content_name:c.productName,content_ids:[c.productId],content_type:'product',value:c.price,currency:c.currency};
let initialized = false;
const sent = new Set();
function track(name, data = {}, custom = false) {
 if (consent !== 'granted') return;
 try { window.fbq?.(custom ? 'trackCustom' : 'track', name, {...base,...data}); } catch {}
}
function once(name, data = {}, custom = false) {
 if (sent.has(name) || consent !== 'granted') return;
 sent.add(name); track(name,data,custom);
}
// Preserve campaign parameters on checkout links after optional cookie consent.
// Only fill missing query keys; existing checkout values are preserved.
export function fallbackUrl(href, search) {
 const url = new URL(href), source = new URLSearchParams(search);
 const allowed = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','fbclid'];
 for (const name of allowed) {
  const value = source.get(name);
  if (!url.searchParams.has(name) && value && value.length <= 1024 && !/@|\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(value)) url.searchParams.set(name,value);
 }
 url.searchParams.set('product_id',c.productId);
 return url.href;
}
function activate() {
 if (initialized || consent !== 'granted') return;
 initialized = true;
 if (!window.fbq) {
  const q = window.fbq = function(){q.callMethod ? q.callMethod.apply(q,arguments) : q.queue.push(arguments)};
  window._fbq=q; q.push=q; q.loaded=true; q.version='2.0'; q.queue=[];
  const script=document.createElement('script'); script.async=true; script.src='https://connect.facebook.net/en_US/fbevents.js'; document.head.append(script);
 }
 window.fbq('consent','grant');
 window.fbq('init',c.metaPixelId);
 once('PageView'); once('ViewContent');

}
for (const link of links) {
 const prepare = () => { if (consent === 'granted') { try { link.href=fallbackUrl(link.href,location.search); } catch {} } };
 link.addEventListener('pointerdown',prepare);
 link.addEventListener('contextmenu',prepare);
 link.addEventListener('click',()=>{prepare();track('CheckoutClick',{button_position:link.dataset.checkout},true)});
 link.addEventListener('auxclick',e=>{if(e.button===1){prepare();track('CheckoutClick',{button_position:link.dataset.checkout},true)}});
}
function setConsent(value) {
 consent=value;
 try {localStorage.setItem(key,JSON.stringify({value,expires:Date.now()+180*86400000}));}catch{}
 panel.hidden=true;
 if(value==='granted') activate();
 else if(initialized) {try{window.fbq?.('consent','revoke')}catch{} location.reload();}
}
for(const button of document.querySelectorAll('[data-consent]')) button.addEventListener('click',()=>setConsent(button.dataset.consent));
document.querySelector('#privacy-settings')?.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus()});
if(panel) panel.hidden=consent!==null;
activate();
// Count watched intervals, not the playhead: seeking cannot manufacture progress.
const video=document.querySelector('video');
const videoSent=new Set();
try{for(const name of JSON.parse(sessionStorage.getItem('sementinhas-video')||'[]'))videoSent.add(name)}catch{}
function videoEvent(name){
 if(consent!=='granted'||videoSent.has(name))return;
 videoSent.add(name);track(name,{},true);
 try{sessionStorage.setItem('sementinhas-video',JSON.stringify([...videoSent]))}catch{}
}
video?.addEventListener('play',()=>videoEvent('VideoPlay'));
video?.addEventListener('timeupdate',()=>{
 if(!Number.isFinite(video.duration)||!video.duration)return;
 let watched=0;for(let i=0;i<video.played.length;i++)watched+=video.played.end(i)-video.played.start(i);
 const percent=100*watched/video.duration;
 for(const mark of [25,50,75])if(percent>=mark)videoEvent('Video'+mark);
});
video?.addEventListener('ended',()=>{
 let watched=0;for(let i=0;i<video.played.length;i++)watched+=video.played.end(i)-video.played.start(i);
 if(watched/video.duration>=.95)videoEvent('VideoComplete');
});
