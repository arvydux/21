// PDF page mapping: a common cover, then fourteen pages per language (10 regular + 4 festive order menu).
const MenuBookState = (() => {
  const languages = ['lt', 'ru', 'en', 'pl'];
  const starts = {cheburekai:2, vaikams:3, desertai:4, uzkandziai:5, sriubos:7, naminiai:6, bulviniai:8, gerimai:9};
  const categoriesByPage = {2:'cheburekai',3:'vaikams',4:'desertai',5:'uzkandziai',6:'uzkandziai',7:'naminiai',8:'bulviniai',9:'gerimai',10:'gerimai',11:'gerimai'};
  const pagesOf = {cheburekai:[2], vaikams:[3], desertai:[4], uzkandziai:[5,6], naminiai:[6,7], sriubos:[7], bulviniai:[8], gerimai:[9,10,11]};
  const validPage = n => Number.isInteger(n) && n >= 1 && n <= 57;
  const pageFor = (lang, category) => (starts[category] || 2) + Math.max(0,languages.indexOf(lang))*14;
  function pageInfo(page, preferredCategory) {
    if(!validPage(page) || page===1) return null;
    const index=Math.floor((page-2)/14);
    const relativePage=(page-2)%14+2;
    const category=(pagesOf[preferredCategory]||[]).includes(relativePage)?preferredCategory:(categoriesByPage[relativePage]||preferredCategory||'cheburekai');
    return {lang:languages[index],category};
  }
  return {validPage,pageFor,pageInfo};
})();
if(typeof module!=='undefined') module.exports=MenuBookState;
