const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const search=document.querySelector('.search');
if(search){search.addEventListener('submit',e=>{e.preventDefault();const q=search.querySelector('input').value.trim().toLowerCase();if(!q)return;const target=[...document.querySelectorAll('h1,h2,h3,p')].find(el=>el.textContent.toLowerCase().includes(q));if(target){target.scrollIntoView({behavior:'smooth',block:'center'});target.classList.add('search-hit');setTimeout(()=>target.classList.remove('search-hit'),1500);}else{alert('По вашему запросу ничего не найдено.');}});}
