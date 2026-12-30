(() => {
 const menuButton=document.getElementById('menuButton');
 const nav=document.getElementById('nav');
 if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   menuButton.setAttribute('aria-expanded',String(open));
   menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
 }
 const progress=document.getElementById('scrollProgress');
 const update=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';};
 addEventListener('scroll',update,{passive:true});update();
 const copy=document.getElementById('copyEmail'),toast=document.getElementById('toast');
 if(copy)copy.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText('ghimireh77123@gmail.com');if(toast){toast.textContent='Email copied to clipboard';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200);}}
  catch(e){location.href='mailto:ghimireh77123@gmail.com';}
 });
})();