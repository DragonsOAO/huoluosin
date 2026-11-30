// Only interactions run in the browser; the complete design is already in HTML.
const intro=document.querySelector('.site-intro-loader');
intro?.addEventListener('animationend',event=>{if(event.target===intro)intro.remove();});
setTimeout(()=>intro?.remove(),2200);
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(performance.getEntriesByType('navigation')[0]?.type==='reload'){
 history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);
}
const header=document.querySelector('body>header');
const menuToggle=header.querySelector('.mobile-menu-toggle');
const mobileMenu=header.querySelector('#mobile-site-menu');
function closeMenu(){mobileMenu.hidden=true;menuToggle.setAttribute('aria-expanded','false');}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';mobileMenu.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));});
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('click',event=>{if(!header.contains(event.target))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileMenu.hidden){closeMenu();menuToggle.focus();}});
matchMedia('(max-width:650px)').addEventListener('change',closeMenu);
document.addEventListener('dragstart',event=>{if(event.target.closest('img,svg'))event.preventDefault();});
document.addEventListener('selectstart',event=>{if(event.target.closest('img,svg'))event.preventDefault();});
let toastTimer;
document.addEventListener('click',event=>{
 const pending=event.target.closest('[data-link-pending],[data-pending]');
 if(!pending)return;event.preventDefault();
 document.querySelector('.toast')?.remove();clearTimeout(toastTimer);
 const toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');
 toast.textContent=(pending.dataset.pending||'官方')+' 連結準備中';document.body.append(toast);
 toastTimer=setTimeout(()=>toast.remove(),2200);
});
