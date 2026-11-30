(()=>{
 const chosen=new Set(),form=document.getElementById('quote-form');
 const summary=document.createElement('div');summary.className='selected-wrap-options';summary.hidden=true;
 const title=document.createElement('strong');title.textContent='Your wrap options';
 const list=document.createElement('ul');summary.append(title,list);form.querySelector('h3').after(summary);
 const input=document.createElement('input');input.type='hidden';input.name='wrap_options';form.append(input);
 document.querySelectorAll('[data-wrap-option]').forEach(button=>button.addEventListener('click',()=>{
  const name=button.dataset.wrapOption;if(chosen.has(name))chosen.delete(name);else chosen.add(name);
  const active=chosen.has(name);button.setAttribute('aria-pressed',String(active));button.textContent=active?'Added to quote':'Add to my quote';button.closest('article').classList.toggle('option-selected',active);
  list.replaceChildren(...[...chosen].map(name=>{const li=document.createElement('li');li.textContent=name;return li;}));summary.hidden=!chosen.size;input.value=[...chosen].join(', ');
 }));
})();
