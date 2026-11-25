(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const questions=[
 ['The actual problem','Is the problem defined in operational terms, with evidence of its size and consequences?'],
 ['Expected results','Are proposed benefits, costs, time estimates and uncertainties supported rather than asserted?'],
 ['Cross-team effects','Have downstream groups, customer requirements and the people doing the work been involved?'],
 ['Data and integration','Has someone checked where required data comes from, who owns it and how it crosses systems?'],
 ['Alternatives','Has leadership compared doing nothing, fixing the process, simplifying scope or using an existing capability?'],
 ['Adoption and accountability','Is there an owner for implementation, training, exceptions, measuring results and ongoing support?']
 ];
 const el=$('techQuestions');
 for(let i=0;i<questions.length;i++){
  const row=document.createElement('fieldset');row.style.cssText='border:0;border-bottom:1px solid #d5e2df;padding:0 0 17px;margin:0 0 17px';
  const title=document.createElement('legend');title.style.cssText='font-weight:800;margin-bottom:8px';title.textContent=(i+1)+'. '+questions[i][0];row.appendChild(title);
  const q=document.createElement('p');q.textContent=questions[i][1];q.style.cssText='margin:0 0 9px;color:#34494d';row.appendChild(q);
  const choices=[['proven','Documented'],['unsure','Not sure'],['missing','Not addressed']];
  for(const [value,label] of choices){const holder=document.createElement('label');holder.style.cssText='display:inline-flex;align-items:center;gap:5px;margin:3px 13px 3px 0;cursor:pointer;font-size:.9rem';const input=document.createElement('input');input.type='radio';input.name='question'+i;input.value=value;input.style.width='auto';holder.appendChild(input);holder.appendChild(document.createTextNode(label));row.appendChild(holder);}
  el.appendChild(row);
 }
 function update(){
  const needing=[], answered=[];
  for(let i=0;i<questions.length;i++){
   const selected=document.querySelector(`input[name="question${i}"]:checked`);
   if(selected){answered.push(selected.value);if(selected.value!=='proven')needing.push(i);}
  }
  if(!answered.length){$('techResults').classList.add('hidden');$('techStatus').textContent='Mark at least one question to see your checklist.';return;}
  $('techResults').classList.remove('hidden');$('techStatus').textContent=answered.length+' of '+questions.length+' questions answered. Missing responses are not assumed to be good or bad.';
  $('techCount').textContent=needing.length+' of '+answered.length+' answered';
  const list=$('techList');list.replaceChildren();
  if(!needing.length){const li=document.createElement('li');li.textContent='All answered issues were marked documented. Consider reviewing the quality of the evidence before deciding.';list.appendChild(li);}
  else for(const i of needing){const li=document.createElement('li');const strong=document.createElement('strong');strong.textContent=questions[i][0]+': ';li.appendChild(strong);li.appendChild(document.createTextNode(questions[i][1]));list.appendChild(li);}
 }
 el.addEventListener('change',update);
 $('techForm').addEventListener('reset',()=>setTimeout(update,0));
 $('techSample').addEventListener('click',()=>{
  const vals=['proven','unsure','missing','unsure','missing','unsure'];
  vals.forEach((v,i)=>document.querySelector(`input[name="question${i}"][value="${v}"]`).checked=true);
  update();$('techStatus').textContent='FICTIONAL EXAMPLE loaded. These answers do not describe any real company.';
 });
 $('techPrint').addEventListener('click',()=>window.print());
 $('techEmail').addEventListener('click',()=>{
  const message=$('techInquiry').value.trim(),status=$('techEmailStatus');
  if(message.length<25){status.textContent='Add two or three sentences about the decision and its deadline before preparing an inquiry.';return;}
  const address='contact@bqlibrary.org';
  const subject='Inquiry: Independent Organizational Readiness Review';
  const body='Hello,\n\nI am considering an organizational readiness review for a technology or business-process investment. Here is the decision and our readiness question (no confidential material):\n\n'+message+'\n\nPlease let me know whether this fits your scope and how you would proceed.\n';
  const url='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  status.textContent='Your email app may open with a draft. Send the draft from your email app when you are ready.';
  const draft=document.createElement('a');
  draft.href=url;
  draft.click();
 });
 update();
})();
