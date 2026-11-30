// Reloads start from the cover; normal in-page navigation still uses anchors.
document.addEventListener('dragstart',event=>{
  if(event.target.closest('img,svg'))event.preventDefault();
});
document.addEventListener('selectstart',event=>{
  if(event.target.closest('img,svg'))event.preventDefault();
});
// Only Instagram is enabled as an external destination during local review.
function isEnabledDestination(href){
  try {const url=new URL(href,location.href);return url.origin===location.origin||url.protocol==='tel:'||url.hostname==='www.instagram.com'||url.hostname==='instagram.com';}catch{return false;}
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(link&&(link.hasAttribute('data-link-pending')||!isEnabledDestination(link.getAttribute('href')||''))){event.preventDefault();event.stopImmediatePropagation();}
},true);
const externalLinkObserver=new MutationObserver(()=>{
  document.querySelectorAll('a[href]').forEach(link=>{
    if(isEnabledDestination(link.getAttribute('href')))return;
    if(link.closest('.footer-menu')){link.remove();return;}
    link.removeAttribute('href');link.removeAttribute('target');link.removeAttribute('rel');
    link.setAttribute('data-link-pending','');link.setAttribute('aria-disabled','true');link.title='連結尚未開放';
    const action=link.querySelector('b');if(action)action.textContent='即將開放';
  });
});
externalLinkObserver.observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
if ('scrollRestoration' in history) history.scrollRestoration='manual';
const isPageReload=performance.getEntriesByType('navigation')[0]?.type==='reload';
if(isPageReload){
  history.replaceState(null,'',location.pathname+location.search);
  const resetScroll=()=>window.scrollTo({top:0,left:0,behavior:'instant'});
  resetScroll();
  window.addEventListener('load',()=>{resetScroll();requestAnimationFrame(resetScroll);},{once:true});
}
