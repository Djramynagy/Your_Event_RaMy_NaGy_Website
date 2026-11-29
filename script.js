const langBtn=document.getElementById('langBtn');let lang='ar';
function setLanguage(next){lang=next;document.documentElement.lang=next;document.documentElement.dir=next==='ar'?'rtl':'ltr';document.body.dir=next==='ar'?'rtl':'ltr';document.querySelectorAll('[data-ar]').forEach(el=>{el.innerHTML=el.dataset[next]});langBtn.textContent=next==='ar'?'EN':'عربي';}
langBtn.addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
document.getElementById('year').textContent=new Date().getFullYear();