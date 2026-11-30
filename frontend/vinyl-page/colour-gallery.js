(()=>{
const box=document.getElementById('dialog-image');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
new MutationObserver(()=>{
 if(box.querySelector('.photo-gallery'))return;
 const code=document.getElementById('dialog-code').textContent.split(' · ')[0],brand=document.getElementById('dialog-brand').textContent;
 const r=window.wrapColours.find(x=>x.code===code&&x.brand===brand);if(!r||!r.gallery?.length)return;
 const slides=[r.image,...r.gallery].filter(Boolean);if(slides.length<2)return;
 const gallery=make('div',null,'photo-gallery'),frame=make('div',null,'photo-frame'),img=make('img'),controls=make('div',null,'photo-controls'),prev=make('button','Previous'),next=make('button','Next'),status=make('span');
 prev.type=next.type='button';prev.setAttribute('aria-label','Previous colour photo');next.setAttribute('aria-label','Next colour photo');status.setAttribute('role','status');
 let index=0;const show=()=>{img.src=slides[index];img.alt=r.brand+' '+r.name+' manufacturer image '+(index+1);status.textContent=(index+1)+' / '+slides.length;prev.disabled=index===0;next.disabled=index===slides.length-1;};
 img.addEventListener('error',()=>{status.textContent='Image unavailable · '+(index+1)+' / '+slides.length;});
 prev.addEventListener('click',()=>{if(index>0){index--;show();}});next.addEventListener('click',()=>{if(index<slides.length-1){index++;show();}});
 controls.append(prev,status,next);frame.append(img);gallery.append(frame,controls,make('p','Manufacturer colour gallery · Confirm the finish with a physical sample.','photo-caption'));box.replaceChildren(gallery);show();
}).observe(box,{childList:true});
})();
