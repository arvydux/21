const menuStrings={
 browseDishes:['Rinktis patiekalus','Выбрать блюда','Explore the menu','Wybierz dania'],playVideo:['Paleisti vaizdo įrašą','Воспроизвести видео','Play video','Odtwórz film'],pauseVideo:['Pristabdyti vaizdo įrašą','Приостановить видео','Pause video','Wstrzymaj film'],
 viewPrompt:['Kaip norite rinktis?','Как вам удобнее?','How would you like to browse?','Jak wolisz przeglądać?'],viewLabel:['Meniu rodinys','Вид меню','Menu view','Widok menu'],listView:['Sąrašas','Список','List','Lista'],bookView:['Knyga','Книга','Book','Książka'],bookHeading:['Meniu, kurį norisi vartyti.','Меню, которое хочется листать.','A menu to turn the pages of.','Menu, które chce się przeglądać.'],bookHint:['Vartykite puslapius arba pasirinkite kategoriją.','Листайте страницы или выбирайте раздел.','Turn the pages or choose a category.','Przewracaj strony lub wybierz kategorię.'],bookTitle:['Prusakovų užeigos meniu knyga','Книга меню Prusakovų užeiga','Prusakovų užeiga menu book','Książka menu Prusakovų užeiga'],bookNote:['Patogiau ieškoti patiekalo?','Хотите найти конкретное блюдо?','Looking for a particular dish?','Szukasz konkretnego dania?'],backToList:['Atverti sąrašą','Открыть список','Browse the list','Otwórz listę'],
 home:['Pradžia','Главная','Home','Strona główna'],breadcrumbs:['Kelias','Навигация по страницам','Breadcrumbs','Ścieżka nawigacji'],heroKicker:['PRUSAKOVŲ UŽEIGA','PRUSAKOVŲ UŽEIGA','PRUSAKOVŲ UŽEIGA','PRUSAKOVŲ UŽEIGA'],
 menuHero1:['Mūsų meniu.','Наше меню.','Our menu.','Nasze menu.'],menuHero2:['Jūsų skoniui.','На ваш вкус.','Your favourites.','Twój smak.'],menuIntro:['Traškūs čeburekai, naminiai patiekalai ir saldūs malonumai. Išsirinkite, ko norisi šiandien.','Хрустящие чебуреки, домашние блюда и сладкие удовольствия. Выбирайте, чего хочется сегодня.','Crispy chebureki, homestyle dishes and sweet treats. Find what you are craving today.','Chrupiące czebureki, domowe dania i słodkie przyjemności. Wybierz to, na co masz dziś ochotę.'],menuHeroAlt:['Auksinis traškus čeburekas lėkštėje ant medinio stalo','Золотистый чебурек на тарелке на деревянном столе','Golden crispy cheburek on a plate on a wooden table','Złocisty czeburek na talerzu na drewnianym stole'],photoCaption:['Maži ritualai. Didelis skonis.','Маленькие ритуалы. Большой вкус.','Little rituals. Plenty of flavour.','Małe rytuały. Wielki smak.'],
 categories:['Meniu kategorijos','Категории меню','Menu categories','Kategorie menu'],searchLabel:['Paieška visame meniu','Поиск по всему меню','Search the whole menu','Szukaj w całym menu'],searchPlaceholder:['Patiekalas arba ingredientas','Блюдо или ингредиент','Dish or ingredient','Danie lub składnik'],clearSearch:['Išvalyti paiešką','Очистить поиск','Clear search','Wyczyść wyszukiwanie'],potatoTime:['Bulviniai patiekalai ruošiami apie 25 min.','Картофельные блюда готовятся около 25 минут.','Potato dishes take around 25 minutes to prepare.','Przygotowanie dań ziemniaczanych trwa około 25 minut.'],half:['½ porcijos','½ порции','Half portion','½ porcji'],full:['Pilna porcija','Полная порция','Full portion','Pełna porcja'],extras:['Priedai','Добавки','Extras','Dodatki'],sauces:['Padažai','Соусы','Sauces','Sosy'],extrasIntro:['Pasirinkite prie patiekalo','На выбор к блюду','Choose to accompany your dish','Do wyboru do dania'],chebExtrasIntro:['Pasirinkite prie čebureko','На выбор к чебуреку','Add to your cheburek','Do wyboru do czeburka'],
 askPhone:['Pasiteirauti telefonu','Уточнить по телефону','Ask us by phone','Zapytaj telefonicznie'],inPdf:['Patiekalas PDF meniu','Блюдо в меню PDF','Dish in the PDF menu','Danie w menu PDF'],quickActions:['Greiti veiksmai','Быстрые действия','Quick actions','Szybkie działania'],resultsTitle:['Paieškos rezultatai','Результаты поиска','Search results','Wyniki wyszukiwania'],resultsCount:['Rasta: {count}','Найдено: {count}','Found: {count}','Znaleziono: {count}'],noResults:['Nieko neradome','Ничего не найдено','No dishes found','Nie znaleziono dań'],noResultsHint:['Pabandykite kitą patiekalo ar ingrediento pavadinimą.','Попробуйте другое название блюда или ингредиента.','Try a different dish or ingredient name.','Spróbuj innej nazwy dania lub składnika.'],backMenu:['Grįžti į meniu','Вернуться к меню','Back to the menu','Wróć do menu'],allMenu:['VISAS MENIU','ВСЁ МЕНЮ','THE WHOLE MENU','CAŁE MENU'],
 ageNote:['N18 ir N20 žymėjimai pateikti pagal meniu PDF.','Обозначения 18+ и 20+ приведены согласно меню PDF.','18+ and 20+ labels follow the PDF menu.','Oznaczenia 18+ i 20+ zgodnie z menu PDF.']
};
const groupNames={signature:['Firminiai','Фирменные','Signature','Firmowe'],meat:['Su mėsa','С мясом','With meat','Z mięsem'],cheese:['Su sūriu','С сыром','With cheese','Z serem'],dumplings:['Naminiai koldūnai','Домашние колдуны','Homemade dumplings','Domowe kołduny'],baked:['Užkepti patiekalai','Запечённые блюда','Baked dishes','Dania zapiekane'],sharing:['Pasidalinti','На компанию','To share','Do podzielenia się'],snacks:['Mėgstami užkandžiai','Любимые закуски','Favourite snacks','Ulubione przekąski'],tea:['Arbata','Чай','Tea','Herbata'],coffee:['Kava','Кофе','Coffee','Kawa'],soft:['Gaivieji gėrimai','Безалкогольные напитки','Soft drinks','Napoje orzeźwiające'],beer:['Alus ir sidras','Пиво и сидр','Beer and cider','Piwo i cydr'],wine:['Vynas','Вино','Wine','Wino'],spirits:['Stiprieji gėrimai','Крепкие напитки','Spirits','Mocne alkohole']};
const localeIndex={lt:0,ru:1,en:2,pl:3};
/** Phones get the phone PDF (cover + 20 pages per language); dish pages are A4 pages within a language. */
const PHONE_PDF=!matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
const PHONE_OF_A4=[0,0,3,5,6,7,9,10,12,14,15,16,18,19,20,21];
function pdfHref(a4Page,category){if(!PHONE_PDF)return `../assets/menu.pdf#page=${a4Page+localeIndex[lang]*14}`;const page=category==='sriubos'&&a4Page===7?11:PHONE_OF_A4[a4Page];return `../assets/menu-mobile.pdf#page=${page+localeIndex[lang]*20}`;}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>(n/100).toFixed(2).replace('.',',')+' €';
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/ё/g,'е');
let lang='lt',activeCategory='cheburekai',query='',selectedDish=null,menuView='list',bookPage=2,bookLoaded=false,bookPendingPage=null;
const t=k=>menuStrings[k]?.[localeIndex[lang]]||translations[lang]?.[k]||translations.lt[k]||k;
const local=a=>Array.isArray(a)?(a[localeIndex[lang]]||a[0]):a;
const category=id=>MENU_DATA.categories.find(c=>c.id===id);
function readLocation(){const params=new URLSearchParams(location.search);lang=Object.hasOwn(localeIndex,params.get('lang'))?params.get('lang'):'lt';activeCategory=category(params.get('category'))?params.get('category'):'cheburekai';query=(params.get('q')||'').slice(0,150);menuView=params.get('view')==='book'?'book':'list';bookPage=Number(params.get('page'));if(!MenuBookState.validPage(bookPage))bookPage=MenuBookState.pageFor(lang,activeCategory);if(menuView==='book'){const info=MenuBookState.pageInfo(bookPage,activeCategory);if(info){lang=info.lang;activeCategory=info.category;}}}
function syncLocation(){const u=new URL(location.href);u.searchParams.set('lang',lang);if(activeCategory==='cheburekai')u.searchParams.delete('category');else u.searchParams.set('category',activeCategory);if(query)u.searchParams.set('q',query);else u.searchParams.delete('q');if(menuView==='book'){u.searchParams.set('view','book');u.searchParams.set('page',bookPage);}else{u.searchParams.delete('view');u.searchParams.delete('page');}history.replaceState(history.state,'',u);}
function prices(d){return d.variants?`<div class="price-variants">${d.variants.map(v=>`<div class="price-variant"><span>${esc(menuStrings[v.label]?t(v.label):v.label.replace('ml',lang==='ru'?'мл':'ml'))}</span><strong>${money(v.price)}</strong></div>`).join('')}</div>`:`<strong class="menu-item-price">${money(d.price)}</strong>`;}
function age(d){return d.age?`<span class="age-label">${lang==='lt'?'N'+d.age:d.age+'+'}</span>`:'';}
function photo(d){return `<button class="menu-photo" data-dish="${d.id}" aria-label="${esc(t('details')+': '+local(d.name))}"><img src="../assets/${d.image}" alt="${esc(local(d.name))}" width="1448" height="1086" loading="lazy" decoding="async"><span class="zoom-icon" aria-hidden="true"><svg><use href="#i-expand"/></svg></span></button>`;}
function card(d){return `<article class="menu-card">${photo(d)}<div class="menu-item-heading"><h3><button data-dish="${d.id}">${esc(local(d.name))}</button>${age(d)}</h3>${d.variants?'':prices(d)}</div>${d.description?`<p class="menu-item-description">${esc(local(d.description))}</p>`:''}${d.variants?prices(d):''}</article>`;}
function row(d){return `<div class="menu-list-item"><div><div class="menu-list-name"><button data-dish="${d.id}">${esc(local(d.name))}</button>${age(d)}</div>${d.description?`<p class="menu-list-description">${esc(local(d.description))}</p>`:''}</div>${prices(d)}</div>`;}
function heading(key,ageLabel=false){return `<div class="menu-group-heading"><h3>${esc(local(groupNames[key]))}${ageLabel?`<small>${lang==='lt'?'N20':'20+'}</small>`:''}</h3></div>`;}
function grid(list,cls=''){return list.length?`<div class="menu-card-grid ${cls}">${list.map(card).join('')}</div>`:'';}
function list(list){return list.length?`<div class="menu-list">${list.map(row).join('')}</div>`:'';}
const DRINK_GROUPS=['tea','coffee','soft','beer','spirits','wine'];
function group(key,rows,cls='',aged=false){const photographed=rows.filter(d=>d.image),plain=rows.filter(d=>!d.image);return `<section class="menu-group ${cls}">${heading(key,aged)}${grid(photographed,DRINK_GROUPS.includes(key)?'tea-grid drink-grid':'')}${list(plain)}</section>`;}
function extras(cat){const items=MENU_DATA.extras[cat];if(!items)return'';return `<aside class="extras-panel"><div class="extras-heading"><h3>${esc(t(['bulviniai','uzkandziai'].includes(cat)?'sauces':'extras'))}</h3><p>${esc(t(cat==='cheburekai'?'chebExtrasIntro':'extrasIntro'))}</p></div><div class="extras-list">${items.map(d=>`<div><span>${esc(local(d.name))}</span><strong>${money(d.price)}</strong></div>`).join('')}</div></aside>`;}
function wide(d){return `<article class="wide-dish">${photo(d)}<div><div class="menu-item-heading"><h3><button data-dish="${d.id}">${esc(local(d.name))}</button></h3>${prices(d)}</div><p class="menu-item-description">${esc(local(d.description))}</p></div></article>`;}
function renderCategory(id){const rows=MENU_DATA.items.filter(d=>d.category===id),g=k=>rows.filter(d=>d.group===k);let html='';
 if(id==='cheburekai')html=group('signature',g('signature'),'signature-menu')+`<div class="classic-menu">${group('meat',g('meat'))}${group('cheese',g('cheese'))}</div>`;
 else if(id==='naminiai')html=group('dumplings',g('dumplings'))+group('baked',g('baked'));
 else if(id==='sriubos')html=`<div class="soup-layout">${card(rows.find(d=>d.image))}${list(rows.filter(d=>!d.image))}</div>`;
 else if(id==='uzkandziai')html=`<section class="menu-group">${heading('sharing')}${wide(g('sharing')[0])}</section>`+group('snacks',g('snacks'));
 else if(id==='gerimai')html=group('tea',g('tea'))+group('coffee',g('coffee'))+group('soft',g('soft'))+group('beer',g('beer'),'',true)+group('wine',g('wine'),'',true)+group('spirits',g('spirits'),'',true);
 else html=grid(rows,id==='vaikams'?'kids-grid':'');return html+extras(id);
}
function searchItems(q){const terms=normalize(q.trim()).split(/\s+/).filter(Boolean);return MENU_DATA.items.filter(d=>{const hay=normalize([...d.name,...(d.description||[]),...category(d.category).name].join(' '));return terms.every(w=>hay.includes(w));});}
function renderSearch(rows){if(!rows.length)return `<div class="empty-results"><svg aria-hidden="true"><use href="#i-search"/></svg><h3>${esc(t('noResults'))}</h3><p>${esc(t('noResultsHint'))}</p><button class="button button-green" data-clear>${esc(t('backMenu'))}</button></div>`;return MENU_DATA.categories.map(c=>{const found=rows.filter(d=>d.category===c.id);if(!found.length)return'';return `<h3 class="search-category-heading">${esc(local(c.name))}</h3>${grid(found.filter(d=>d.image))}${list(found.filter(d=>!d.image))}`;}).join('');}
function render(){const searching=menuView==='list'&&query.trim().length>0,cat=category(activeCategory),rows=searching?searchItems(query):MENU_DATA.items.filter(d=>d.category===activeCategory);
 $('#categoryTitle').textContent=searching?t('resultsTitle'):local(cat.name);$('#categoryIntro').textContent=searching?t('resultsCount').replace('{count}',rows.length):local(cat.intro);$('#categoryKicker').textContent=t(searching?'allMenu':'menuEyebrow');$('#categoryNote').hidden=searching||activeCategory!=='bulviniai';
 $('#menuResults').classList.toggle('search-results',searching);$('#menuResults').innerHTML=searching?renderSearch(rows):renderCategory(activeCategory);$('#clearSearch').hidden=!query;$('#resultAnnouncement').textContent=t('resultsCount').replace('{count}',rows.length);
 $$('#categoryNav button').forEach(b=>b.setAttribute('aria-pressed',String(!searching&&b.dataset.category===activeCategory)));
}
function applyLanguage(navigateBook=true){document.documentElement.lang=lang;$('#language').value=lang;document.title=`${t('menu')} · Prusakovų užeiga`;
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));$$('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));$$('[data-alt]').forEach(el=>el.alt=t(el.dataset.alt));$$('[data-placeholder]').forEach(el=>el.placeholder=t(el.dataset.placeholder));
 $$('[data-home]').forEach(a=>a.href=`../?lang=${lang}${a.dataset.home?'#'+a.dataset.home:''}`);$$('[data-about-page]').forEach(a=>a.href=`../apie-mus/?lang=${lang}`);$$('[data-contact-page]').forEach(a=>a.href=`../kontaktai/?lang=${lang}`);$$('[data-menu-page]').forEach(a=>a.href=`./?lang=${lang}`);$$('.pdf-link').forEach(a=>a.href=PHONE_PDF?`../assets/menu-mobile.pdf#page=${2+localeIndex[lang]*20}`:pdfHref(2));
 $('#categoryNav').innerHTML=MENU_DATA.categories.map(c=>`<button type="button" data-category="${c.id}" aria-pressed="${c.id===activeCategory}">${esc(local(c.name))}</button>`).join('');$('#menuSearch').value=query;render();if(selectedDish)fillDish(selectedDish);$('#bookFrame').title=t('bookTitle');applyMenuView(navigateBook);updateMenuVideoControl();
}
function clearSearch(){query='';$('#menuSearch').value='';syncLocation();render();$('#menuSearch').focus();}
$('#menuSearch').addEventListener('input',e=>{query=e.target.value.slice(0,150);syncLocation();render();});$('#menuSearch').addEventListener('keydown',e=>{if(e.key==='Escape'&&query){e.preventDefault();clearSearch();}});$('#clearSearch').addEventListener('click',clearSearch);
$('#categoryNav').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;bookPage=MenuBookState.pageFor(lang,activeCategory);query='';$('#menuSearch').value='';syncLocation();render();if(menuView==='book'){bookPendingPage=bookPage;navigateBook();}b.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});$('#catalog').scrollIntoView({behavior:'instant',block:'start'});});
$('#categoryNav').addEventListener('keydown',e=>{const buttons=$$('#categoryNav button'),i=buttons.indexOf(e.target);if(i<0)return;let n;if(e.key==='ArrowRight')n=(i+1)%buttons.length;if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;if(e.key==='Home')n=0;if(e.key==='End')n=buttons.length-1;if(n!==undefined){e.preventDefault();buttons[n].focus();}});
$('#language').addEventListener('change',e=>{const previousInfo=MenuBookState.pageInfo(bookPage);const relativePage=previousInfo?(bookPage-2)%14:0;lang=e.target.value;bookPage=bookPage===1?1:2+localeIndex[lang]*14+relativePage;syncLocation();applyLanguage();});
const dishDialog=$('#menuDishDialog'),navDialog=$('#navDialog');
function openDialog(d){d.showModal();document.body.style.overflow='hidden';}
function fillDish(d){$('#dishName').textContent=local(d.name);$('#dishCategory').textContent=local(category(d.category).name);$('#dishDescription').textContent=d.description?local(d.description):'';$('#dishPrices').innerHTML=prices(d)+age(d);$('#dishCooking').hidden=d.category!=='bulviniai';$('#dishSource').href=pdfHref(d.page,d.category);$('#dishImage').hidden=!d.image;dishDialog.classList.toggle('no-photo',!d.image);dishDialog.classList.toggle('fit-contain',d.fit==='contain');if(d.image){$('#dishImage').src='../assets/'+d.image;$('#dishImage').alt=local(d.name);}}
$('#menuResults').addEventListener('click',e=>{if(e.target.closest('[data-clear]')){clearSearch();return;}const b=e.target.closest('[data-dish]');if(!b)return;const d=MENU_DATA.items.find(d=>d.id===b.dataset.dish);if(d){selectedDish=d;fillDish(d);openDialog(dishDialog);}});
$('#openNav').addEventListener('click',()=>openDialog(navDialog));
$$('dialog').forEach(d=>{d.querySelectorAll('.close-dialog').forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('close',()=>{document.body.style.overflow='';if(d===dishDialog)selectedDish=null;});d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();});});
navDialog.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navDialog.close()));window.addEventListener('popstate',()=>{if(phoneBookOpen()){leavePhoneBook();return;}readLocation();applyLanguage();});
const bookFrame=$('#bookFrame');
function navigateBook(){if(bookLoaded){bookPendingPage=bookPendingPage??bookPage;bookFrame.contentWindow.postMessage({type:'menu-book:go',page:bookPendingPage,lang,category:activeCategory},location.origin);}}
function applyMenuView(navigate=true){
 if(menuView==='book'&&navigate)bookPendingPage=bookPage;
 $('#listPanel').hidden=menuView!=='list';$('#bookPanel').hidden=menuView!=='book';document.body.dataset.menuView=menuView;
 $$('[data-menu-view]').forEach(b=>{const selected=b.dataset.menuView===menuView;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;});
 if(menuView==='book'){
   if(!bookFrame.hasAttribute('src'))bookFrame.src=`book/index.html?lang=${lang}#p${bookPage}`;
   else if(navigate)requestAnimationFrame(navigateBook);
 }
}
function chooseView(view){if(view===menuView){if(view==='book'&&PHONE_PDF)openPhoneBook();return;}setBookExpanded(false);menuView=view;syncLocation();render();applyMenuView();$('#catalog').scrollIntoView({behavior:'instant',block:'start'});if(view==='book'&&PHONE_PDF)openPhoneBook();}
/* Phones and tablets: "Knyga" opens the book full screen over the page; closing it (X, Esc, back button) returns to the list. */
function phoneBookOpen(){return PHONE_PDF&&menuView==='book'&&$('#bookPanel').classList.contains('book-expanded');}
function openPhoneBook(){setBookExpanded(true);if(!history.state?.phoneBook)history.pushState({phoneBook:true},'',location.href);}
function leavePhoneBook(){setBookExpanded(false);menuView='list';syncLocation();render();applyMenuView();}
function closeBook(){if(!PHONE_PDF||menuView!=='book'){setBookExpanded(false);return;}if(history.state?.phoneBook)history.back();else leavePhoneBook();}
$$('[data-menu-view]').forEach(b=>b.addEventListener('click',()=>chooseView(b.dataset.menuView)));
$('.menu-view-switch').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const view=e.key==='Home'?'list':e.key==='End'?'book':menuView==='list'?'book':'list';chooseView(view);$('#'+view+'Tab').focus();});
$('#backToList').addEventListener('click',()=>{chooseView('list');$('#menuSearch').focus({preventScroll:true});});
bookFrame.addEventListener('load',()=>{bookLoaded=true;if(menuView==='book')navigateBook();});
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==bookFrame.contentWindow||!e.data)return;
 if(e.data.type==='menu-book:expand'){if(e.data.expanded===true)setBookExpanded(true);else closeBook();return;}
 if(e.data.type==='menu-book:ready'){bookLoaded=true;if(menuView==='book')navigateBook();return;}
 if(e.data.type!=='menu-book:page'||!MenuBookState.validPage(e.data.page)||menuView!=='book')return;
 if(bookPendingPage!==null&&e.data.page!==bookPendingPage)return;
 bookPendingPage=null;bookPage=e.data.page;const info=MenuBookState.pageInfo(bookPage,activeCategory);
 if(info){const changed=lang!==info.lang;lang=info.lang;activeCategory=info.category;if(changed)applyLanguage(false);else render();}
 syncLocation();
});
function setBookExpanded(expanded){
 const panel=$('#bookPanel');panel.classList.toggle('book-expanded',expanded);document.body.classList.toggle('book-is-expanded',expanded);document.body.style.overflow=expanded?'hidden':'';
 if(bookLoaded)bookFrame.contentWindow.postMessage({type:'menu-book:expanded',expanded},location.origin);
 if(!expanded&&document.activeElement===$('#closeBookFull'))$('#bookTab').focus({preventScroll:true});
}
$('#closeBookFull').addEventListener('click',closeBook);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#bookPanel').classList.contains('book-expanded')){e.preventDefault();closeBook();}});
const menuHeroVideo=$('#menuHeroVideo'),menuVideoControl=$('#menuVideoControl'),menuVideoHero=$('.menu-video-hero');
const menuMotionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let menuVideoWantsPlay=!menuMotionPreference.matches&&!navigator.connection?.saveData,menuVideoInView=false;
function updateMenuVideoControl(){
 const playing=!menuHeroVideo.paused&&!menuHeroVideo.ended;
 const label=menuVideoControl.querySelector('span');
 label.dataset.t=playing?'pause':'play';label.textContent=t(label.dataset.t);
 menuVideoControl.querySelector('use').setAttribute('href',playing?'#i-pause':'#i-play');
 menuVideoControl.setAttribute('aria-label',t(playing?'pauseVideo':'playVideo'));
}
async function playMenuHeroVideo(){try{await menuHeroVideo.play();}catch{updateMenuVideoControl();}}
function showMenuVideoPoster(){menuVideoWantsPlay=false;menuHeroVideo.pause();menuVideoHero.classList.remove('video-ready');menuVideoControl.hidden=true;}
menuHeroVideo.muted=true;
menuVideoControl.hidden=false;
menuVideoControl.addEventListener('click',()=>{menuVideoWantsPlay=menuHeroVideo.paused;if(menuVideoWantsPlay)playMenuHeroVideo();else menuHeroVideo.pause();});
menuHeroVideo.addEventListener('playing',()=>{menuVideoHero.classList.add('video-ready');updateMenuVideoControl();});
['play','pause','ended'].forEach(event=>menuHeroVideo.addEventListener(event,updateMenuVideoControl));
menuHeroVideo.addEventListener('error',showMenuVideoPoster);
menuHeroVideo.querySelector('source').addEventListener('error',showMenuVideoPoster);
new IntersectionObserver(([entry])=>{menuVideoInView=entry.isIntersecting&&entry.intersectionRatio>=.15;if(!menuVideoInView)menuHeroVideo.pause();else if(menuVideoWantsPlay&&!document.hidden)playMenuHeroVideo();},{threshold:.15,rootMargin:`-${Math.ceil($('.site-header').getBoundingClientRect().height)}px 0px 0px 0px`}).observe(menuHeroVideo);
document.addEventListener('visibilitychange',()=>{if(document.hidden)menuHeroVideo.pause();else if(menuVideoWantsPlay&&menuVideoInView)playMenuHeroVideo();});
menuMotionPreference.addEventListener('change',e=>{if(e.matches){menuVideoWantsPlay=false;menuHeroVideo.pause();}});
readLocation();applyLanguage();
if(PHONE_PDF&&menuView==='book')openPhoneBook();
