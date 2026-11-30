(() => {
 const form=document.getElementById('quote-form'),status=document.getElementById('form-status'),button=form.querySelector('[type="submit"]');
 let sending=false;
 form.addEventListener('submit',async event=>{
  event.preventDefault(); if(sending || !form.reportValidity())return;
  const data=new FormData(form);
  for(const [k,v] of data.entries())if(typeof v==='string')data.set(k,v.trim());
  if(data.get('botcheck'))return;
  const key=window.WRAP_FORM_KEY;
  if(!key){
   const body=['Name','Email','Phone','Vehicle','Coverage','Finish','Message'].map(k=>k+': '+(data.get(k.toLowerCase())||'')).join('\n');
   window.location.href='mailto:ak.wraps.customs@gmail.com?subject='+encodeURIComponent('Vinyl wrap quote request')+'&body='+encodeURIComponent(body);
   status.textContent='Your email app will open with your quote request. Send the email to complete your enquiry, or call (236) 412-5010.';return;
  }
  sending=true;button.disabled=true;status.textContent='Sending your request…';
  data.append('access_key',key);data.append('subject','Vinyl wrap quote request — AK Wraps & Customs');data.append('from_name',String(data.get('name')||'Website visitor'));
  try{
   const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:data,signal:AbortSignal.timeout(20000)});
   const json=await response.json();
   if(!response.ok || json.success!==true)throw Error('Not delivered');
   status.textContent='Thank you—your quote request has been sent. Our studio will be in touch.';
  }catch{status.textContent='Your request could not be sent. Please try again or call (236) 412-5010. Your details are still here.';}
  finally{sending=false;button.disabled=false;}
 });
})();
