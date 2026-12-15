
import * as pdfjsLib from './vendor/pdf.min.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc = './vendor/pdf.worker.min.mjs';

/** ?menu=sventinis shows the holiday orders menu of one language (assets/sventinis-xx.pdf) instead of the full menu. */
const QUERY = new URLSearchParams(location.search);
const HOLIDAY = QUERY.get('menu') === 'sventinis';
const HOLIDAY_LANG = ['lt', 'ru', 'en', 'pl'].includes(QUERY.get('lang')) ? QUERY.get('lang') : 'lt';
const FIRST_PAGE = HOLIDAY ? 1 : 2;
/** Phones get the phone menu (one tall page per screen), like the homepage book. */
const PHONE = !matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
document.documentElement.classList.toggle('phone-embed', PHONE && parent !== window);
const SOURCE = HOLIDAY ? `../../assets/sventinis-${HOLIDAY_LANG}.pdf` : PHONE ? '../../assets/menu-mobile.pdf' : '../../assets/menu-book.pdf';
const LANGUAGE_STARTS = PHONE || HOLIDAY ? [] : [2, 16, 30, 44];
const PER_LANGUAGE = PHONE ? 20 : 14;
const A4_PAGES = 1 + 4 * 14;
/**
 * The menu page always speaks in A4 page numbers (cover + 14 per language); on phones they are
 * translated to the phone PDF (cover + 20 per language). Index = page within a language.
 */
const PHONE_OF_A4 = [0, 0, 3, 5, 6, 7, 9, 10, 12, 14, 15, 16, 18, 19, 20, 21];
const A4_OF_PHONE = [0, 0, 2, 2, 2, 3, 4, 5, 5, 6, 7, 7, 8, 8, 9, 10, 11, 11, 12, 13, 14, 15];
const PHONE_OF_CATEGORY = { sriubos: 11 };
function toBook(page, category) {
  if (!PHONE || HOLIDAY || page <= 1) return page;
  const language = Math.floor((page - 2) / 14), within = (page - 2) % 14 + 2;
  const own = PHONE_OF_CATEGORY[category];
  return language * 20 + (own && A4_OF_PHONE[own] === within ? own : PHONE_OF_A4[within]);
}
function toMenu(page) {
  if (!PHONE || HOLIDAY || page <= 1) return page;
  return Math.floor((page - 2) / 20) * 14 + A4_OF_PHONE[(page - 2) % 20 + 2];
}
const KEEP_RENDERED = 6;
const CURL_ANGLE = 1.25;
const CURL_WIDTH = 0.07;
const CURL_DIP = 0.007;
const book = document.getElementById('book');
const status = document.getElementById('status');
const counter = document.getElementById('counter');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const pages = [];
const sheets = [];
const rendered = new Map();
let pdf, flipbook, pageSize, queue = Promise.resolve(), focusPage = null, pendingGo = null, navigating = false;

/**
 * Flipbook sheets as PDF page numbers, with a blank sheet (0) before every language
 * that would otherwise start on a right-hand page, so each language opens as a spread.
 */
function buildSheets() {
  for (let n = 1; n <= pdf.numPages; n++) {
    if (LANGUAGE_STARTS.includes(n) && sheets.length % 2 === 0) {
      sheets.push(0);
    }
    sheets.push(n);
  }
}

function sheetOf(pageNumber) {
  return Math.max(sheets.indexOf(pageNumber), 0);
}

function pageFromHash() {
  const n = parseInt(location.hash.replace('#p', ''), 10);
  return toBook(n >= 1 && n <= A4_PAGES ? n : FIRST_PAGE);
}

async function targetPage(dest) {
  const explicit = typeof dest === 'string' ? await pdf.getDestination(dest) : dest;
  if (!explicit) {
    return null;
  }
  const ref = explicit[0];
  return (typeof ref === 'object' ? await pdf.getPageIndex(ref) : ref) + 1;
}

function spreadSide(index) {
  if (flipbook.getOrientation() !== 'landscape' || index === 0) {
    return null;
  }
  return index % 2 === 1 ? 'left' : 'right';
}

/**
 * Redraws the strip of the page next to the spine as paper bending into the binding:
 * columns follow a cylinder (compressed towards the spine), get shaded by the surface
 * angle, and the top and bottom edges dip slightly.
 */
function curl(source, side) {
  const width = source.width;
  const height = source.height;
  const radius = width * CURL_WIDTH / Math.sin(CURL_ANGLE);
  const flat = Math.round(width - radius * Math.sin(CURL_ANGLE));
  const scale = width / (flat + radius * CURL_ANGLE);
  const out = document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d');
  const mirror = (x, w) => side === 'left' ? x : width - x - w;

  ctx.drawImage(source, mirror(0, flat * scale), 0, flat * scale, height, mirror(0, flat), 0, flat, height);

  for (let d = 0; d < width - flat; d++) {
    const from = Math.asin(Math.min(d / radius, Math.sin(CURL_ANGLE)));
    const to = Math.asin(Math.min((d + 1) / radius, Math.sin(CURL_ANGLE)));
    const theta = (from + to) / 2;
    const sourceX = (flat + radius * from) * scale;
    const sourceWidth = Math.max((to - from) * radius * scale, 1);
    const dip = height * CURL_DIP * (1 - Math.cos(theta)) / (1 - Math.cos(CURL_ANGLE));
    const x = mirror(flat + d, 1);

    ctx.drawImage(source, mirror(sourceX, sourceWidth), 0, sourceWidth, height, x, dip, 1, height - 2 * dip);

    const bend = 1 - Math.cos(theta);
    const shade = side === 'left' ? 0.34 * bend ** 1.4 : 0.26 * bend ** 2.2;
    const shine = (side === 'left' ? 0.1 : 0.32) * Math.exp(-(((theta - 0.55) / 0.22) ** 2));
    ctx.fillStyle = `rgba(55, 40, 20, ${shade})`;
    ctx.fillRect(x, dip, 1, height - 2 * dip);
    ctx.fillStyle = `rgba(255, 255, 255, ${shine})`;
    ctx.fillRect(x, dip, 1, height - 2 * dip);
  }

  return out;
}

function renderBlank(index) {
  const width = flipbook.getBoundsRect().pageWidth || 400;
  const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(width * pageSize.height / pageSize.width * ratio);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--paper');
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const side = spreadSide(index);
  pages[index].replaceChildren(side ? curl(canvas, side) : canvas);
  pages[index].classList.add('ready');
}

async function render(index) {
  if (sheets[index] === 0) {
    renderBlank(index);
    return;
  }
  const holder = pages[index];
  const page = await pdf.getPage(sheets[index]);
  const base = page.getViewport({ scale: 1 });
  const width = flipbook.getBoundsRect().pageWidth || 400;
  const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
  const viewport = page.getViewport({ scale: width / base.width * ratio });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  const side = spreadSide(index);

  const links = [];
  for (const note of await page.getAnnotations()) {
    if (note.subtype !== 'Link' || !note.dest) {
      continue;
    }
    const target = await targetPage(note.dest);
    if (!target) {
      continue;
    }
    const [x0, y0, x1, y1] = pdfjsLib.Util.normalizeRect(note.rect);
    const a = document.createElement('a');
    a.href = '#p' + target;
    a.dataset.page = target;
    a.setAttribute('aria-label',text('page')+' '+target);
    a.style.left = (x0 / base.width * 100) + '%';
    a.style.top = ((base.height - y1) / base.height * 100) + '%';
    a.style.width = ((x1 - x0) / base.width * 100) + '%';
    a.style.height = ((y1 - y0) / base.height * 100) + '%';
    links.push(a);
  }

  holder.replaceChildren(side ? curl(canvas, side) : canvas, ...links);
  holder.classList.add('ready');
}

function renderAround(index) {
  const wanted = [index, index + 1, index - 1, index + 2, index + 3, index - 2];
  for (const [key, holder] of rendered) {
    if (Math.abs(key - index) > KEEP_RENDERED) {
      holder.replaceChildren();
      holder.classList.remove('ready');
      rendered.delete(key);
    }
  }
  for (const i of wanted) {
    if (i < 0 || i >= pages.length || rendered.has(i)) {
      continue;
    }
    rendered.set(i, pages[i]);
    queue = queue.then(() => render(i)).catch(() => rendered.delete(i));
  }
}

function update(index) {
  const lastSheet = flipbook.getOrientation() === 'landscape' && index > 0 ? Math.min(index + 1, sheets.length - 1) : index;
  const shown = sheets.slice(index, lastSheet + 1).filter(Boolean);
  const first = shown[0] || sheets[index + 1] || sheets[index - 1];
  const last = shown[shown.length - 1] || first;
  counter.textContent = (last > first ? first + '–' + last : last) + ' / ' + pdf.numPages;
  if(!shown.includes(focusPage)) focusPage=first;
  if(focusPage>1&&!HOLIDAY) setLanguage(['lt','ru','en','pl'][Math.floor((focusPage-2)/PER_LANGUAGE)]);
  if(!navigating)parent.postMessage({type:'menu-book:page',page:toMenu(focusPage),pages:shown.map(toMenu)},location.origin);
  prev.disabled = index === 0;
  next.disabled = lastSheet >= sheets.length - 1;
  next.classList.toggle('hint', index === 0);
  history.replaceState(null, '', '#p' + toMenu(focusPage));
  renderAround(index);
  centerCover(index);
}

function centerCover(index) {
  const closed = flipbook.getOrientation() === 'landscape' && index === 0;
  book.style.setProperty('--cover-shift', -flipbook.getBoundsRect().pageWidth / 2 + 'px');
  book.classList.toggle('closed', closed);
}

const languageCodes=['lt','ru','en','pl'];
let readerLanguage=languageCodes.includes(new URLSearchParams(location.search).get('lang'))?new URLSearchParams(location.search).get('lang'):'lt';
const words={
 loading:['Meniu kraunamas…','Загружаем меню…','Loading the menu…','Ładowanie menu…'],cover:['Viršelis','Обложка','Cover','Okładka'],zoom:['Padidinti','Увеличить','Zoom in','Powiększ'],zoomOut:['Sumažinti','Уменьшить','Zoom out','Pomniejsz'],previous:['Atgal','Назад','Previous','Wstecz'],next:['Pirmyn','Далее','Next','Dalej'],full:['Visas ekranas','Полный экран','Full screen','Pełny ekran'],exitFull:['Išeiti iš viso ekrano','Выйти из полного экрана','Exit full screen','Wyjdź z pełnego ekranu'],close:['Uždaryti','Закрыть','Close','Zamknij'],page:['Puslapis','Страница','Page','Strona'],book:['Meniu knyga','Книга меню','Menu book','Książka menu'],controls:['Knygos valdymas','Управление книгой','Book controls','Sterowanie książką'],error:['Nepavyko atidaryti knygos.','Не удалось загрузить книгу.','The book could not be loaded.','Nie udało się otworzyć książki.'],pdf:['Atverti PDF','Открыть PDF','Open PDF','Otwórz PDF']
};
const text=key=>words[key][Math.max(0,languageCodes.indexOf(readerLanguage))];
function setLanguage(value){
 if(!languageCodes.includes(value))return;
 readerLanguage=value;document.documentElement.lang=value;
 document.querySelectorAll('[data-text]').forEach(el=>el.textContent=text(el.dataset.text));
 const labels={prev:'previous',next:'next',zoom:'zoom',zoomIn:'zoom',zoomOut:'zoomOut',closeZoom:'close',fullscreen:(document.fullscreenElement||(!(PHONE&&parent!==window)&&document.documentElement.classList.contains('expanded')))?'exitFull':'full'};
 for(const [id,key] of Object.entries(labels))document.getElementById(id).setAttribute('aria-label',text(key));
 book.setAttribute('aria-label',text('book'));document.querySelector('.nav').setAttribute('aria-label',text('controls'));document.title='Prusakovų užeiga · '+text('book');
}
function goToPage(menuPage,language,category){
 if(!Number.isInteger(menuPage)||menuPage<1||menuPage>A4_PAGES)return;
 const page=toBook(menuPage,category);
 setLanguage(language);
 if(!flipbook){pendingGo={page:menuPage,lang:language,category};return;}
 pendingGo=null;
 requestAnimationFrame(()=>{
  navigating=true;flipbook.update();focusPage=page;setLanguage(language);
  flipbook.turnToPage(sheetOf(page));
  navigating=false;update(flipbook.getCurrentPageIndex());
 });
}
addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==parent)return;
 if(event.data?.type==='menu-book:expanded'){document.documentElement.classList.toggle('expanded',event.data.expanded===true);setLanguage(readerLanguage);return;}
 if(event.data?.type==='menu-book:go')goToPage(event.data.page,event.data.lang,event.data.category);
});
document.getElementById('cover').addEventListener('click',()=>goToPage(1,readerLanguage));
const zoomDialog=document.getElementById('zoomDialog');
const zoomCanvas=document.getElementById('zoomCanvas');
const zoomScroll=document.getElementById('zoomScroll');
let zoomPage=1,zoomScale=1,zoomTask=null,zoomRevision=0;
function sizeZoom(){
 const width=Math.max(650,Math.min(innerWidth-80,1000))*zoomScale;
 zoomCanvas.style.width=Math.round(width)+'px';
 document.getElementById('zoomIn').disabled=zoomScale>=2;
 document.getElementById('zoomOut').disabled=zoomScale<=0.75;
}
async function showZoom(pageNumber=focusPage){
 if(!pdf||!Number.isInteger(pageNumber)||pageNumber<1||pageNumber>pdf.numPages)return;
 zoomPage=pageNumber;const revision=++zoomRevision;
 if(zoomTask){zoomTask.cancel();zoomTask=null;}
 const loading=document.getElementById('zoomLoading');loading.textContent=text('loading');loading.hidden=false;zoomCanvas.hidden=true;
 document.getElementById('zoomTitle').textContent=text('page')+' '+zoomPage+' / '+pdf.numPages;
 document.getElementById('zoomPrevious').disabled=zoomPage===1;document.getElementById('zoomNext').disabled=zoomPage===pdf.numPages;
 if(!zoomDialog.open)zoomDialog.showModal();
 try{
  const page=await pdf.getPage(zoomPage);if(revision!==zoomRevision)return;
  const base=page.getViewport({scale:1});const viewport=page.getViewport({scale:1900/base.width});
  const renderedCanvas=document.createElement('canvas');renderedCanvas.width=Math.ceil(viewport.width);renderedCanvas.height=Math.ceil(viewport.height);
  zoomTask=page.render({canvasContext:renderedCanvas.getContext('2d'),viewport});await zoomTask.promise;
  if(revision!==zoomRevision)return;zoomTask=null;zoomCanvas.width=renderedCanvas.width;zoomCanvas.height=renderedCanvas.height;zoomCanvas.getContext('2d').drawImage(renderedCanvas,0,0);sizeZoom();zoomCanvas.hidden=false;loading.hidden=true;zoomScroll.scrollTop=0;zoomScroll.scrollLeft=0;
 }catch(error){if(error.name==='RenderingCancelledException'||revision!==zoomRevision)return;loading.textContent=text('error');}
}
document.getElementById('zoom').addEventListener('click',()=>{zoomScale=1;showZoom();});
book.addEventListener('dblclick',event=>{const page=Number(event.target.closest('[data-pdf-page]')?.dataset.pdfPage);if(page){zoomScale=1;showZoom(page);}});
document.getElementById('zoomPrevious').addEventListener('click',()=>showZoom(zoomPage-1));
document.getElementById('zoomNext').addEventListener('click',()=>showZoom(zoomPage+1));
document.getElementById('zoomIn').addEventListener('click',()=>{zoomScale=Math.min(2,zoomScale+0.25);sizeZoom();});
document.getElementById('zoomOut').addEventListener('click',()=>{zoomScale=Math.max(0.75,zoomScale-0.25);sizeZoom();});
document.getElementById('closeZoom').addEventListener('click',()=>zoomDialog.close());
zoomDialog.addEventListener('close',()=>{zoomRevision++;if(zoomTask){zoomTask.cancel();zoomTask=null;}});
zoomDialog.addEventListener('click',event=>{const r=zoomDialog.getBoundingClientRect();if(event.target===zoomDialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))zoomDialog.close();});
document.addEventListener('fullscreenchange',()=>{setLanguage(readerLanguage);});document.addEventListener('webkitfullscreenchange',()=>{setLanguage(readerLanguage);});
setLanguage(readerLanguage);

try {
  pdf = await pdfjsLib.getDocument({ url: SOURCE, isEvalSupported: false }).promise;
  const first = await pdf.getPage(1);
  const size = first.getViewport({ scale: 1 });
  pageSize = size;
  buildSheets();

  for (let i = 0; i < sheets.length; i++) {
    const holder = document.createElement('div');
    holder.className = 'page';
    holder.dataset.pdfPage=sheets[i];
    holder.setAttribute('role','img');
    holder.setAttribute('aria-label',text('page')+' '+sheets[i]);
    pages.push(holder);
  }

  flipbook = new St.PageFlip(book, {
    width: size.width,
    height: size.height,
    size: 'stretch',
    minWidth: 240,
    maxWidth: 1000,
    minHeight: 300,
    maxHeight: 2000,
    showCover: true,
    usePortrait: true,
    mobileScrollSupport: false,
    maxShadowOpacity: 0.4,
    flippingTime: matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 650,
    startPage: sheetOf(pageFromHash()),
  });
  flipbook.loadFromHTML(pages);
  flipbook.on('flip', (event) => update(event.data));
  flipbook.on('changeState', (event) => {
    if (event.data === 'user_fold' || event.data === 'flipping') {
      book.classList.remove('closed');
    } else if (event.data === 'read') {
      centerCover(flipbook.getCurrentPageIndex());
    }
  });
  flipbook.on('changeOrientation', () => {
    for (const [key, holder] of rendered) {
      holder.replaceChildren();
      holder.classList.remove('ready');
      rendered.delete(key);
    }
    update(flipbook.getCurrentPageIndex());
  });

  addEventListener('hashchange', () => {
    const target = sheetOf(pageFromHash());
    if (target !== flipbook.getCurrentPageIndex()) {
      focusPage=pageFromHash();
      flipbook.turnToPage(target);
      update(flipbook.getCurrentPageIndex());
    }
  });
  book.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-page]');
    if (link) {
      event.preventDefault();
      focusPage=Number(link.dataset.page);
      flipbook.flip(sheetOf(focusPage));
    }
  });
  const fullscreen = document.getElementById('fullscreen');
  // Phones get the book full screen over the page already (see menu.js), so there the
  // button toggles real browser fullscreen of this frame; iPhone Safari has none, so it hides.
  const PHONE_EMBED = PHONE && parent !== window;
  const fsEnabled = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  fullscreen.hidden = (PHONE_EMBED && !fsEnabled) || (HOLIDAY && !PHONE_EMBED);
  fullscreen.addEventListener('click', () => {
    if(PHONE_EMBED){
      const el = document.documentElement;
      if(document.fullscreenElement || document.webkitFullscreenElement)(document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else{ const request = el.requestFullscreen || el.webkitRequestFullscreen; if(request){ const result = request.call(el); if(result?.catch)result.catch(()=>{}); } }
    }
    else if(parent!==window){parent.postMessage({type:'menu-book:expand',expanded:!document.documentElement.classList.contains('expanded')},location.origin);}
    else if(document.fullscreenElement)document.exitFullscreen();
    else if(document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>{});
  });
  let renderedWidth = flipbook.getBoundsRect().pageWidth;
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const width = flipbook.getBoundsRect().pageWidth;
      if (Math.abs(width - renderedWidth) > 40) {
        renderedWidth = width;
        const current = flipbook.getCurrentPageIndex();
        for (const [key, holder] of rendered) {
          if (Math.abs(key - current) > 3) {
            holder.replaceChildren();
            holder.classList.remove('ready');
          }
          rendered.delete(key);
        }
      }
      update(flipbook.getCurrentPageIndex());
    }, 250);
  });
  prev.addEventListener('click', () => flipbook.flipPrev());
  next.addEventListener('click', () => flipbook.flipNext());
  addEventListener('keydown', (event) => {
    if(zoomDialog.open || ['INPUT','SELECT','TEXTAREA'].includes(event.target.tagName))return;
    if(event.key==='Escape'&&document.documentElement.classList.contains('expanded')){event.preventDefault();parent.postMessage({type:'menu-book:expand',expanded:false},location.origin);return;}
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      flipbook.flipPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      flipbook.flipNext();
    }
  });

  status.hidden = true;
  focusPage=pageFromHash();
  document.getElementById('zoom').disabled=false;
  if(pendingGo)goToPage(pendingGo.page,pendingGo.lang,pendingGo.category);
  else update(flipbook.getCurrentPageIndex());
  parent.postMessage({type:'menu-book:ready'},location.origin);
} catch (error) {
  status.replaceChildren();const message=document.createElement('div');message.textContent=text('error')+' ';const link=document.createElement('a');link.href=HOLIDAY?SOURCE:'../../assets/menu.pdf';link.target='_blank';link.rel='noopener';link.textContent=text('pdf');message.append(link);status.append(message);
}
