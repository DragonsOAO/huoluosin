(()=>{
 const host=document.querySelector('.product-display');
 const buttons=[...document.querySelectorAll('.product-thumbnails button')];
 if(!host||!buttons.length)return;
 const initial=host.querySelector('img'),cache=new Map();
 let revision=0;
 const prepare=button=>{
  const key=button.dataset.image;
  if(cache.has(key))return cache.get(key);
  const image=new Image();
  for(const name of ['width','height','sizes'])if(initial.hasAttribute(name))image.setAttribute(name,initial.getAttribute(name));
  image.loading='eager';image.decoding='async';image.fetchPriority='low';
  image.srcset=button.dataset.srcset;image.src=key;
  const entry={image,ready:false,promise:null};
  entry.promise=image.decode().then(()=>{entry.ready=true;return image;}).catch(()=>{cache.delete(key);return null;});
  cache.set(key,entry);
  return entry;
 };
 const show=(button,image,ticket)=>{
  if(!image||ticket!==revision)return;
  image.alt=button.dataset.alt;image.style.objectFit=button.dataset.fit;
  const current=host.querySelector('img');
  if(current!==image)current.replaceWith(image);
  host.classList.remove('is-loading');host.setAttribute('aria-busy','false');
  buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 };
 buttons.forEach(button=>{
  for(const event of ['pointerenter','focus','touchstart'])button.addEventListener(event,()=>prepare(button),{passive:true});
  button.addEventListener('click',()=>{
   const ticket=++revision;
   if(host.querySelector('img').getAttribute('src')===button.dataset.image)return;
   const entry=prepare(button);entry.image.fetchPriority='high';
   if(entry.ready)show(button,entry.image,ticket);
   else entry.promise.then(image=>show(button,image,ticket));
  });
 });
 const warm=()=>{
  const connection=navigator.connection;
  if(connection?.saveData||/2g/.test(connection?.effectiveType||''))return;
  const start=async()=>{for(const button of buttons.slice(1))await prepare(button).promise;};
  if('requestIdleCallback' in window)window.requestIdleCallback(start,{timeout:2500});
  else setTimeout(start,500);
 };
 if(document.readyState==='complete')warm();else window.addEventListener('load',warm,{once:true});
})();
