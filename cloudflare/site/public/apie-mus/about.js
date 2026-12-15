'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let lang=new URLSearchParams(location.search).get('lang')||'lt';if(!ABOUT_COPY[lang])lang='lt';
let activeFilter='all',lightboxPhotos=ABOUT_PHOTOS,photoIndex=0,returnFocus=null;
const t=key=>ABOUT_COPY[lang][key]??translations[lang][key]??translations.lt[key]??key;
const caption=id=>ABOUT_COPY[lang].photos[id],asset=(id,size=1448)=>`../assets/about/photo-${id}${id===5?'-prusakovu':''}-${size}.webp`;
const gallery=$('#galleryGrid'),dialog=$('#photoDialog'),stage=$('#lightboxStage'),fullPhoto=$('#fullPhoto'),navDialog=$('#navDialog');
const visiblePhotos=()=>ABOUT_PHOTOS.filter(photo=>activeFilter==='all'||photo.category===activeFilter);
const locale=()=>({lt:'lt-LT',ru:'ru-RU',en:'en-GB',pl:'pl-PL'}[lang]);
function renderGallery(){
 const photos=visiblePhotos();gallery.classList.toggle('is-filtered',activeFilter!=='all');
 gallery.innerHTML=photos.map(photo=>{
  const number=String(ABOUT_PHOTOS.indexOf(photo)+1).padStart(2,'0');
  return `<figure class="gallery-card"><button type="button" data-photo="${photo.id}" aria-label="${esc(t('openPhoto')+': '+caption(photo.id))}"><img src="${asset(photo.id,480)}" srcset="${asset(photo.id,480)} 480w, ${asset(photo.id,900)} 900w, ${asset(photo.id,1448)} ${photo.width}w" sizes="(max-width:720px) ${photo.id===5&&activeFilter==='all'?'100':'50'}vw, ${photo.id===5&&activeFilter==='all'?'50':'33'}vw" width="${photo.width}" height="${photo.height}" alt="${esc(caption(photo.id))}" loading="lazy" decoding="async"><span class="photo-expand" aria-hidden="true"><svg><use href="#i-expand"/></svg></span><span class="gallery-caption"><small>${number}</small><span>${esc(caption(photo.id))}</span></span></button></figure>`;
 }).join('');
 $('#photoCount').textContent=t('photoCount').replace('{count}',photos.length);
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===activeFilter)));
}
function renderStats(){
 let pending=false;
 [['yearsValue','yearsOfBaking','XX'],['totalValue','chebureksMade','XXX XXX']].forEach(([id,key,placeholder])=>{
  const el=$('#'+id),value=ABOUT_STATS[key],confirmed=Number.isFinite(value)&&value>=0;
  el.innerHTML=`${confirmed?new Intl.NumberFormat(locale()).format(value):placeholder}<span aria-hidden="true">+</span>`;
  if(confirmed)el.removeAttribute('aria-label');else{el.setAttribute('aria-label',t('pending'));pending=true;}
 });
 $('#statsNote').hidden=!pending&&!ABOUT_STATS.illustrative;
}
function applyLanguage(){
 document.documentElement.lang=lang;document.title=`${t('about')} · Prusakovų užeiga`;$('#language').value=lang;$('meta[name="description"]').content=t('pageDescription');
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));$$('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
 $$('[data-home]').forEach(a=>a.href=`../?lang=${lang}${a.dataset.home?'#'+a.dataset.home:''}`);
 $$('[data-menu-page]').forEach(a=>a.href=`../meniu/?lang=${lang}`);$$('[data-contact-page]').forEach(a=>a.href=`../kontaktai/?lang=${lang}`);$$('[data-about-page]').forEach(a=>a.href=`./?lang=${lang}`);
 const menuPdf=!matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches?{file:'menu-mobile.pdf',start:{lt:2,ru:22,en:42,pl:62}}:{file:'menu.pdf',start:{lt:2,ru:16,en:30,pl:44}};$$('.pdf-link').forEach(a=>a.href=`../assets/${menuPdf.file}#page=${menuPdf.start[lang]}`);
 $$('[data-photo-alt]').forEach(img=>img.alt=caption(img.dataset.photoAlt));$$('.story-photos [data-photo]').forEach(b=>b.setAttribute('aria-label',`${t('openPhoto')}: ${caption(b.dataset.photo)}`));
 renderStats();renderGallery();if(dialog.open){renderThumbnails();showPhoto(photoIndex);}
}
function renderThumbnails(){
 $('#photoThumbnails').innerHTML=lightboxPhotos.map((p,i)=>`<button type="button" data-thumbnail="${i}" aria-label="${esc(t('openPhoto')+': '+caption(p.id))}" aria-current="${i===photoIndex}"><img src="${asset(p.id,480)}" alt="" loading="lazy" width="53" height="60"></button>`).join('');
}
function photoLoaded(){stage.classList.remove('is-loading');}
fullPhoto.addEventListener('load',photoLoaded);fullPhoto.addEventListener('error',()=>{photoLoaded();stage.classList.add('is-error');$('#imageError').hidden=false;});
function showPhoto(index){
 photoIndex=(index+lightboxPhotos.length)%lightboxPhotos.length;const photo=lightboxPhotos[photoIndex];
 stage.classList.add('is-loading');stage.classList.remove('is-error');$('#imageError').hidden=true;
 fullPhoto.alt=caption(photo.id);fullPhoto.src=asset(photo.id);$('#photoCaption').textContent=caption(photo.id);$('#photoPosition').textContent=t('photoPosition').replace('{current}',photoIndex+1).replace('{total}',lightboxPhotos.length);
 $$('#photoThumbnails button').forEach((b,i)=>b.setAttribute('aria-current',String(i===photoIndex)));
 const selected=$(`#photoThumbnails [data-thumbnail="${photoIndex}"]`);if(selected)selected.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
 if(fullPhoto.complete&&fullPhoto.naturalWidth)photoLoaded();
}
function openPhoto(id,source){
 lightboxPhotos=source.closest('#galleryGrid')?visiblePhotos():ABOUT_PHOTOS;photoIndex=lightboxPhotos.findIndex(p=>p.id===id);if(photoIndex<0)return;
 returnFocus=source;renderThumbnails();dialog.showModal();document.body.style.overflow='hidden';showPhoto(photoIndex);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(b)openPhoto(Number(b.dataset.photo),b);});
$('.gallery-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b||b.dataset.filter===activeFilter)return;activeFilter=b.dataset.filter;renderGallery();});
$('#closePhoto').addEventListener('click',()=>dialog.close());$('#previousPhoto').addEventListener('click',()=>showPhoto(photoIndex-1));$('#nextPhoto').addEventListener('click',()=>showPhoto(photoIndex+1));
$('#photoThumbnails').addEventListener('click',e=>{const b=e.target.closest('[data-thumbnail]');if(b)showPhoto(Number(b.dataset.thumbnail));});
dialog.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')showPhoto(photoIndex-1);if(e.key==='ArrowRight')showPhoto(photoIndex+1);if(e.key==='Home')showPhoto(0);if(e.key==='End')showPhoto(lightboxPhotos.length-1);}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});
let swipeStart=null;
stage.addEventListener('touchstart',e=>{swipeStart=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
stage.addEventListener('touchend',e=>{if(!swipeStart||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-swipeStart.x,dy=e.changedTouches[0].clientY-swipeStart.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)showPhoto(photoIndex+(dx<0?1:-1));swipeStart=null;},{passive:true});
stage.addEventListener('touchcancel',()=>swipeStart=null,{passive:true});
$('#language').addEventListener('change',e=>{lang=e.target.value;const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);applyLanguage();});
window.addEventListener('popstate',()=>{const l=new URLSearchParams(location.search).get('lang');lang=ABOUT_COPY[l]?l:'lt';applyLanguage();});
$('#openNav').addEventListener('click',()=>{navDialog.showModal();document.body.style.overflow='hidden';});navDialog.querySelector('.close-dialog').addEventListener('click',()=>navDialog.close());navDialog.addEventListener('close',()=>document.body.style.overflow='');navDialog.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navDialog.close()));
navDialog.addEventListener('click',e=>{const r=navDialog.getBoundingClientRect();if(e.target===navDialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))navDialog.close();});
applyLanguage();
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduceMotion.matches&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();const start=performance.now();
  function tick(now){const progress=Math.min((now-start)/1250,1),eased=1-Math.pow(1-progress,3),formatter=new Intl.NumberFormat(locale());$$('[data-count]').forEach(el=>{const n=+el.dataset.count;el.textContent=formatter.format(reduceMotion.matches?n:Math.round(n*eased));});
   [['yearsValue','yearsOfBaking'],['totalValue','chebureksMade']].forEach(([id,key])=>{const target=ABOUT_STATS[key];if(Number.isFinite(target)&&target>=0){const value=reduceMotion.matches?target:Math.round(target*eased);$('#'+id).innerHTML=`${formatter.format(value)}<span aria-hidden="true">+</span>`;}});
   if(progress<1&&!reduceMotion.matches)requestAnimationFrame(tick);
  }requestAnimationFrame(tick);
 },{threshold:.35});observer.observe($('.our-numbers'));
}
