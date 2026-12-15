const contactTranslations={
 lt:{home:'Pradžia',breadcrumbs:'Kelias',visitLine1:'Užsukite.',visitLine2:'Bus skanu.',visitIntro:'Geras maistas ir laikas kartu. Laukiame jūsų Vilniuje.',visitLabel:'Kontaktai ir darbo laikas',lithuania:'Lietuva',copyAddress:'Kopijuoti adresą',copied:'Adresas nukopijuotas',copyFallback:'Savanorių pr. 139C, Vilnius, 03150',reservationLabel:'REZERVACIJA TELEFONU',callIntro:'Norite rezervuoti staliuką? Paskambinkite.',locationEyebrow:'IKI PASIMATYMO PRIE STALO',openMaps:'Atidaryti „Google Maps“',mapTitle:'Prusakovų užeiga — žemėlapis',routeShort:'Maršrutas',entranceLabel:'MŪSŲ UŽEIGA',entranceTitle:'Čia prasideda skanus laikas.',entranceText:'Prusakovų užeiga · Savanorių pr. 139C',beforeVisit:'PRIEŠ UŽSUKANT',chooseDish:'Išsirinkite savo mėgstamiausią.',interiorAlt:'Prusakovų užeigos baras su čeburekų vitrina ir kreidos lenta',entranceAlt:'Prusakovų užeigos fasadas ir įėjimas',closedToday:'Šiandien nedirbame',openUntil:'Šiandien dirbame iki {time}',openFrom:'Šiandien atsidarome {time}',closedNow:'Šiandien jau užsidarėme'},
 ru:{home:'Главная',breadcrumbs:'Навигация по страницам',visitLine1:'Заходите.',visitLine2:'Будет вкусно.',visitIntro:'Вкусная еда и время вместе. Ждём вас в Вильнюсе.',visitLabel:'Контакты и время работы',lithuania:'Литва',copyAddress:'Скопировать адрес',copied:'Адрес скопирован',copyFallback:'Savanorių pr. 139C, Vilnius, 03150',reservationLabel:'БРОНИРОВАНИЕ ПО ТЕЛЕФОНУ',callIntro:'Хотите забронировать столик? Позвоните нам.',locationEyebrow:'ДО ВСТРЕЧИ ЗА СТОЛОМ',openMaps:'Открыть в Google Maps',mapTitle:'Prusakovų užeiga — карта',routeShort:'Маршрут',entranceLabel:'НАШЕ ЗАВЕДЕНИЕ',entranceTitle:'Здесь начинается вкусный отдых.',entranceText:'Prusakovų užeiga · Savanorių pr. 139C',beforeVisit:'ПЕРЕД ВИЗИТОМ',chooseDish:'Выберите то, что вам по вкусу.',interiorAlt:'Барная стойка Prusakovų užeiga с витриной чебуреков и меловой доской',entranceAlt:'Фасад и вход в Prusakovų užeiga',closedToday:'Сегодня выходной',openUntil:'Сегодня открыто до {time}',openFrom:'Сегодня открываемся в {time}',closedNow:'На сегодня мы уже закрылись'},
 en:{home:'Home',breadcrumbs:'Breadcrumbs',visitLine1:'Come in.',visitLine2:'Enjoy a bite.',visitIntro:'Good food and time together. We look forward to seeing you in Vilnius.',visitLabel:'Contact details and opening hours',lithuania:'Lithuania',copyAddress:'Copy address',copied:'Address copied',copyFallback:'Savanorių pr. 139C, Vilnius, 03150',reservationLabel:'RESERVATIONS BY PHONE',callIntro:'Would you like to book a table? Give us a call.',locationEyebrow:'SEE YOU AT THE TABLE',openMaps:'Open in Google Maps',mapTitle:'Prusakovų užeiga — map',routeShort:'Directions',entranceLabel:'OUR RESTAURANT',entranceTitle:'Your next good meal starts here.',entranceText:'Prusakovų užeiga · Savanorių pr. 139C',beforeVisit:'BEFORE YOUR VISIT',chooseDish:'Find your next favourite.',interiorAlt:'Prusakovų užeiga counter with a chebureki display and chalkboard menu',entranceAlt:'Prusakovų užeiga exterior and entrance',closedToday:'Closed today',openUntil:'Open today until {time}',openFrom:'Opening today at {time}',closedNow:'Closed for the day'},
 pl:{home:'Strona główna',breadcrumbs:'Ścieżka nawigacji',visitLine1:'Wpadnij.',visitLine2:'Będzie smacznie.',visitIntro:'Dobre jedzenie i czas razem. Czekamy na Ciebie w Wilnie.',visitLabel:'Dane kontaktowe i godziny otwarcia',lithuania:'Litwa',copyAddress:'Kopiuj adres',copied:'Adres skopiowany',copyFallback:'Savanorių pr. 139C, Vilnius, 03150',reservationLabel:'REZERWACJE TELEFONICZNE',callIntro:'Chcesz zarezerwować stolik? Zadzwoń do nas.',locationEyebrow:'DO ZOBACZENIA PRZY STOLE',openMaps:'Otwórz w Google Maps',mapTitle:'Prusakovų užeiga — mapa',routeShort:'Trasa',entranceLabel:'NASZA RESTAURACJA',entranceTitle:'Tu zaczyna się dobry smak.',entranceText:'Prusakovų užeiga · Savanorių pr. 139C',beforeVisit:'PRZED WIZYTĄ',chooseDish:'Wybierz coś dla siebie.',interiorAlt:'Bar Prusakovų užeiga z witryną czebureków i tablicą kredową',entranceAlt:'Fasada i wejście do Prusakovų užeiga',closedToday:'Dziś nieczynne',openUntil:'Dziś otwarte do {time}',openFrom:'Dziś otwieramy o {time}',closedNow:'Na dziś już zamknięte'}
};
let lang=new URLSearchParams(location.search).get('lang')||'lt';
if(!contactTranslations[lang])lang='lt';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=k=>contactTranslations[lang][k]||translations[lang][k]||translations.lt[k]||k;
function vilniusClock(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Vilnius',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
 return {day:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday),minutes:Number(parts.hour)*60+Number(parts.minute)};
}
function openingState(now=new Date()){
 const {day,minutes}=vilniusClock(now),schedule={3:[600,840],4:[600,840],5:[600,840],6:[660,1020],0:[660,1020]},hours=schedule[day];
 if(!hours)return{day,key:'closedToday',open:false};
 const format=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
 if(minutes<hours[0])return{day,key:'openFrom',time:format(hours[0]),open:false};
 if(minutes>=hours[1])return{day,key:'closedNow',open:false};
 return{day,key:'openUntil',time:format(hours[1]),open:true};
}
function updateOpeningStatus(){
 const state=openingState();$('#openingStatus').textContent=t(state.key).replace('{time}',state.time||'');$('#openingStatus').classList.toggle('is-open',state.open);
 $$('[data-days]').forEach(el=>el.classList.toggle('is-today',el.dataset.days.split(',').map(Number).includes(state.day)));
}
function applyLanguage(){
 document.documentElement.lang=lang;$('#language').value=lang;document.title=`${t('contact')} · Prusakovų užeiga`;
 $$('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $$('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
 $$('[data-alt]').forEach(el=>el.alt=t(el.dataset.alt));$$('[data-title]').forEach(el=>el.title=t(el.dataset.title));
 $$('[data-home]').forEach(a=>{const url=new URL('../',location.href);url.searchParams.set('lang',lang);if(a.dataset.home)url.hash=a.dataset.home;a.href=url.pathname+url.search+url.hash;});
 $$('[data-about-page]').forEach(a=>a.href=`../apie-mus/?lang=${lang}`);$$('[data-contact-page]').forEach(a=>a.href=`./?lang=${lang}`);
 $$('[data-menu-page]').forEach(a=>a.href=`../meniu/?lang=${lang}`);
 const menuPdf=!matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches?{file:'menu-mobile.pdf',start:{lt:2,ru:22,en:42,pl:62}}:{file:'menu.pdf',start:{lt:2,ru:16,en:30,pl:44}};$$('.pdf-link').forEach(a=>a.href=`../assets/${menuPdf.file}#page=${menuPdf.start[lang]}`);
 updateOpeningStatus();
}
$('#language').addEventListener('change',e=>{lang=e.target.value;const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);applyLanguage();});
const nav=$('#navDialog');$('#openNav').addEventListener('click',()=>{nav.showModal();document.body.style.overflow='hidden';});
nav.addEventListener('close',()=>{document.body.style.overflow='';});nav.querySelector('.close-dialog').addEventListener('click',()=>nav.close());
nav.addEventListener('click',e=>{const r=nav.getBoundingClientRect();if(e.target===nav&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))nav.close();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.close()));
let feedbackTimer;
$('#copyAddress').addEventListener('click',async()=>{
 let message;
 try{await navigator.clipboard.writeText('Savanorių pr. 139C, Vilnius, 03150');message=t('copied');}
 catch{message=t('copyFallback');}
 const feedback=$('#copyFeedback');feedback.textContent=message;feedback.classList.add('is-visible');clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>feedback.classList.remove('is-visible'),4500);
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateOpeningStatus();});
setInterval(updateOpeningStatus,60000);applyLanguage();
