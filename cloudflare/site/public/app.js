const localeIndex={lt:0,ru:1,en:2,pl:3};
const dishes=[
 {id:'chef',category:'cheburekai',image:'cheburek-chef.jpeg',price:'7,50',name:['Šefo','Шефский','Chef’s cheburek','Szefa kuchni'],description:['Kiauliena, jautiena, grybai, jalapenai, 2 rūšių sūris.','Свинина, говядина, грибы, халапеньо, два вида сыра.','Pork, beef, mushrooms, jalapeños and two cheeses.','Wieprzowina, wołowina, grzyby, jalapeño i dwa rodzaje sera.']},
 {id:'gourmet',category:'cheburekai',image:'cheburek-gourmet.jpeg',price:'7,50',name:['Gurmaniškas','Гурманский','Gourmet cheburek','Gurmaniškas'],description:['Vištiena, špinatai, pomidorai, sūris.','Курица, шпинат, помидоры, сыр.','Chicken, spinach, tomatoes and cheese.','Kurczak, szpinak, pomidory i ser.']},
 {id:'pachmo',category:'cheburekai',image:'cheburek-pachmo.jpeg',price:'7,50',name:['Pachmo','Пахмо','Pachmo','Pachmo'],description:['Kiauliena, jautiena, saliamis, grybai, marinuoti agurkai, du sūriai.','Свинина, говядина, салями, грибы, маринованные огурцы, два сыра.','Pork, beef, salami, mushrooms, pickles and two cheeses.','Wieprzowina, wołowina, salami, grzyby, ogórki marynowane i dwa sery.']},
 {id:'potatoes',category:'naminiai',image:'potatoes.jpeg',price:'5,00',name:['Traškūs bulviniai blynai','Хрустящие драники','Crispy potato pancakes','Chrupiące placki ziemniaczane'],description:['Be mėsos. Pilna porcija. Gaminimas apie 25 min.; padažai pasirenkami atskirai.','Без мяса. Полная порция. Приготовление около 25 минут; соусы на выбор отдельно.','Without meat. Full portion. Around 25 minutes to prepare; sauces chosen separately.','Bez mięsa. Pełna porcja. Przygotowanie około 25 minut; sosy do wyboru osobno.']},
 {id:'dumplings',category:'naminiai',image:'dumplings-boiled.jpeg',price:'6,50',name:['Naminiai koldūnai','Домашние колдуны','Homemade dumplings','Domowe kołduny'],description:['Virti naminiai koldūnai su grietine.','Отварные домашние колдуны со сметаной.','Boiled homemade dumplings with sour cream.','Gotowane domowe kołduny ze śmietaną.']},
 {id:'zemaitiski',category:'naminiai',image:'potato-meat.jpeg',price:'7,40',name:['Žemaičių blynai','Жемайчю блинай','Samogitian pancakes','Placki żmudzkie'],description:['Su kiauliena. Pilna porcija. Gaminimas apie 25 min.','Картофельные зразы со свининой. Полная порция. Приготовление около 25 минут.','Potato pancakes filled with pork. Full portion. Around 25 minutes to prepare.','Placki ziemniaczane z wieprzowiną. Pełna porcja. Około 25 minut.']},
 {id:'soup',category:'sriubos',image:'soup.jpeg',price:'4,50',name:['Šaltibarščiai','Холодный борщ','Cold beetroot soup','Chłodnik litewski'],description:['Gaivūs šaltibarščiai su bulvėmis.','Освежающий холодный борщ с картофелем.','Refreshing Lithuanian cold beetroot soup, served with potatoes.','Orzeźwiający chłodnik litewski z ziemniakami.']},
 {id:'snacks',category:'uzkandziai',image:'snack-platter.jpeg',price:'18,50',name:['Užkandžių rinkinys','Набор закусок','Sharing platter','Zestaw przekąsek'],description:['Kepta duona, svogūnų ir kalmarų žiedai, sūris, kiaulienos lašiniai, saliamis, traškučiai, alyvuogės, marinuoti agurkėliai ir padažas.','Жареный хлеб, луковые кольца и кольца кальмара, сыр, сало, салями, чипсы, оливки, маринованные огурцы и соус.','Fried bread, onion and calamari rings, cheese, pork fatback, salami, crisps, olives, pickles and sauce.','Smażony chleb, krążki cebulowe i kalmarowe, ser, słonina, salami, chipsy, oliwki, marynowane ogórki i sos.']},
 {id:'dessert',category:'desertai',image:'dessert.jpeg',price:'4,90',name:['Žagarėliai','Хворост','Crispy pastry twists','Faworki'],description:['Su šokolado ir karamelės padažu.','С шоколадным и карамельным соусом.','With chocolate and caramel sauce.','Z sosem czekoladowym i karmelowym.']}
];
let lang=new URLSearchParams(location.search).get('lang')||'lt';if(!translations[lang])lang='lt';
let activeCategory='cheburekai', selectedDish=null;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=k=>translations[lang][k]||translations.lt[k]||k;
const escapeHTML=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const posterVariant=new URLSearchParams(location.search).get('lunch')==='light'?'bright':'green';
const posterPath=`assets/lunch-${posterVariant}.png?v=7`;
$('#lunchPoster').src=posterPath;$('#largePoster').src=posterPath;$('.poster-original').href=posterPath;
if(posterVariant==='bright'){document.body.classList.add('light-poster');$('#lunchPoster').width=1184;$('#lunchPoster').height=1664;}

function renderDishes(){
 const i=localeIndex[lang],list=dishes.filter(d=>d.category===activeCategory),grid=$('#dishGrid');if(!grid)return;
 grid.classList.toggle('single-dish',list.length===1);grid.setAttribute('aria-labelledby',`tab-${activeCategory}`);
 grid.innerHTML=list.map(d=>`<article class="dish-card"><button class="dish-photo" data-dish="${d.id}" aria-label="${escapeHTML(t('details')+': '+d.name[i])}"><img src="assets/${d.image}" alt="${escapeHTML(d.name[i])}" loading="lazy" width="1448" height="1086"></button><div class="dish-copy"><div class="dish-title-row"><h3><button data-dish="${d.id}">${escapeHTML(d.name[i])}</button></h3><span class="dish-price">${d.price} €</span></div><p>${escapeHTML(d.description[i])}</p>${activeCategory==='sriubos'?`<div class="other-soups"><span>${t('alsoSoups')}</span><div><strong>${t('broth')}</strong><b>2,50 €</b></div><div><strong>${t('dailySoup')}</strong><b>2,60 €</b></div><small>${t('soupTime')}</small></div>`:''}</div></article>`).join('');
 $$('[data-filter]').forEach(b=>{const selected=b.dataset.filter===activeCategory;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;});
}
function applyLanguage(){
 document.documentElement.lang=lang;$('#language').value=lang;
 $$('[data-about-page]').forEach(a=>a.href=`apie-mus/?lang=${lang}`);$$('[data-contact-page]').forEach(a=>a.href=`kontaktai/?lang=${lang}`);
 $$('[data-menu-page]').forEach(a=>a.href=`meniu/?lang=${lang}`);$$('[data-holiday-pdf]').forEach(a=>a.href=`assets/sventinis-${lang}.pdf`);$$('[data-category]').forEach(a=>a.href=`meniu/?lang=${lang}&category=${a.dataset.category}`);
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
 const menuPdf=!matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches?{file:'menu-mobile.pdf',start:{lt:2,ru:22,en:42,pl:62}}:{file:'menu.pdf',start:{lt:2,ru:16,en:30,pl:44}};$$('.pdf-link').forEach(a=>a.href=`assets/${menuPdf.file}#page=${menuPdf.start[lang]}`);
 $('#lunchPoster').alt=t('sample');$('#largePoster').alt=t('sample');
 $('#heroVideo').setAttribute('aria-label',t('menuEyebrow'));
 document.title=`Prusakovų užeiga · ${t('pageTitle')}`;
 renderDishes();if(selectedDish)fillDishDialog(selectedDish);updateVideoButton();
}
function openDialog(dialog){dialog.showModal();document.body.style.overflow='hidden';}
$$('dialog').forEach(dialog=>{
 dialog.addEventListener('close',()=>{document.body.style.overflow='';if(dialog.id==='dishDialog')selectedDish=null;});
 dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(dialog.id==='posterDialog'||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
 dialog.querySelectorAll('.close-dialog').forEach(b=>b.addEventListener('click',()=>dialog.close()));
});
$('#openNav').addEventListener('click',()=>openDialog($('#navDialog')));
$$('#navDialog nav a').forEach(a=>a.addEventListener('click',()=>$('#navDialog').close()));
$$('.button-holiday,.mb-holiday').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();const frame=$('#holidayFrame'),src=`meniu/book/index.html?menu=sventinis&lang=${lang}#p1`;if(frame.getAttribute('src')!==src)frame.src=src;openDialog($('#holidayDialog'));}));
['#openPoster','#viewLunch'].forEach(s=>$(s)?.addEventListener('click',()=>openDialog($('#posterDialog'))));
$('#language').addEventListener('change',e=>{lang=e.target.value;const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);applyLanguage();});
function selectCategory(category){activeCategory=category;renderDishes();}
$$('[data-filter]').forEach(button=>{
 button.addEventListener('click',()=>selectCategory(button.dataset.filter));
 button.addEventListener('keydown',e=>{const tabs=$$('[data-filter]'),index=tabs.indexOf(button);let next;
  if(e.key==='ArrowRight')next=(index+1)%tabs.length;if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;
  if(next!==undefined){e.preventDefault();selectCategory(tabs[next].dataset.filter);tabs[next].focus();}
 });
});

function fillDishDialog(d){const i=localeIndex[lang];$('#dishDialogTitle').textContent=d.name[i];$('#dishDialogDescription').textContent=d.description[i];$('#dishDialogPrice').textContent=d.price+' €';$('#dishDialogImage').src='assets/'+d.image;$('#dishDialogImage').alt=d.name[i];}
$('#dishGrid')?.addEventListener('click',e=>{const btn=e.target.closest('[data-dish]');if(!btn)return;selectedDish=dishes.find(d=>d.id===btn.dataset.dish);fillDishDialog(selectedDish);openDialog($('#dishDialog'));});

const video=$('#heroVideo'),reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let wantsPlay=!reduceMotion.matches&&!navigator.connection?.saveData,videoInView=true;
function updateVideoButton(){const paused=video.paused;$('#videoControl use').setAttribute('href',paused?'#i-play':'#i-pause');$('#videoControl span').textContent=t(paused?'play':'pause');$('#videoControl').setAttribute('aria-label',t(paused?'play':'pause'));$('#videoControl').setAttribute('aria-pressed',String(!paused));}
async function playVideo(){try{await video.play();}catch{updateVideoButton();}}
$('#videoControl').addEventListener('click',()=>{wantsPlay=video.paused;if(wantsPlay)playVideo();else video.pause();});
['play','pause','ended','error'].forEach(event=>video.addEventListener(event,updateVideoButton));
const observer=new IntersectionObserver(entries=>{videoInView=entries[0].isIntersecting;if(!videoInView)video.pause();else if(wantsPlay&&!document.hidden)playVideo();},{threshold:.15});observer.observe(video);
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(wantsPlay&&videoInView)playVideo();});
reduceMotion.addEventListener('change',e=>{if(e.matches){wantsPlay=false;video.pause();}});
applyLanguage();if(wantsPlay)playVideo();
(()=>{const lunch=document.getElementById('pietus');if(!lunch||!('IntersectionObserver' in window))return;const links=document.querySelectorAll('nav a[href="#pietus"]');const io=new IntersectionObserver(([entry])=>{links.forEach(link=>{if(entry.isIntersecting)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});},{rootMargin:'-45% 0px -45% 0px'});io.observe(lunch);})();
(()=>{const dateEl=document.getElementById('lunchDate'),statusEl=document.getElementById('lunchStatus');if(!dateEl)return;
const hours={3:['10:00','14:00'],4:['10:00','14:00'],5:['10:00','14:00'],6:['11:00','17:00'],0:['11:00','17:00']};
const copy={
 lt:{open:'Šiandien dirbame iki {t}',soon:'Šiandien dirbame nuo {t}',closed:'Šiandien nedirbame',after:'Šiandien jau uždaryta',next:'laukiame {w} nuo {t}',tomorrow:'rytoj',days:['sekmadienį','pirmadienį','antradienį','trečiadienį','ketvirtadienį','penktadienį','šeštadienį']},
 ru:{open:'Сегодня работаем до {t}',soon:'Сегодня работаем с {t}',closed:'Сегодня выходной',after:'Сегодня уже закрыто',next:'ждём {w} с {t}',tomorrow:'завтра',days:['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу']},
 en:{open:'Open today until {t}',soon:'Opening today at {t}',closed:'Closed today',after:'Closed for today',next:'see you {w} from {t}',tomorrow:'tomorrow',days:['on Sunday','on Monday','on Tuesday','on Wednesday','on Thursday','on Friday','on Saturday']},
 pl:{open:'Dziś otwarte do {t}',soon:'Dziś otwieramy o {t}',closed:'Dziś nieczynne',after:'Dziś już zamknięte',next:'zapraszamy {w} od {t}',tomorrow:'jutro',days:['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę']}};
const locales={lt:'lt-LT',ru:'ru-RU',en:'en-GB',pl:'pl-PL'};
const minutes=t=>{const[h,m]=t.split(':').map(Number);return h*60+m;};
function render(){const lang=document.documentElement.lang in copy?document.documentElement.lang:'lt',c=copy[lang];
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Vilnius'}));
 const d=new Intl.DateTimeFormat(locales[lang],{weekday:'long',month:'long',day:'numeric'}).format(now);dateEl.textContent=d.charAt(0).toUpperCase()+d.slice(1);
 const today=hours[now.getDay()],cur=now.getHours()*60+now.getMinutes();let state,text;
 if(today&&cur<minutes(today[1])){state=cur>=minutes(today[0])?'open':'soon';text=c[state].replace('{t}',state==='open'?today[1]:today[0]);}
 else{state='closed';let n=new Date(now),step=0;do{n.setDate(n.getDate()+1);step++;}while(!hours[n.getDay()]);
  text=(today?c.after:c.closed)+' · '+c.next.replace('{w}',step===1?c.tomorrow:c.days[n.getDay()]).replace('{t}',hours[n.getDay()][0]);}
 statusEl.textContent=text;dateEl.parentElement.dataset.state=state;}
render();document.getElementById('language')?.addEventListener('change',()=>setTimeout(render));setInterval(render,60000);})();
