(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const items=[['observation','Observation'],['context','Context'],['intent','Intent'],['truth','Key truths'],['application','Application'],['prayer','Reflection / prayer']];
 function contents(){return 'SCRIPTURE STUDY JOURNAL\nBQLibrary\n\nPassage: '+($('passage').value.trim()||'[not provided]')+'\nDate: '+($('studyDate').value||'[not provided]')+'\n\n'+items.map(([id,name],i)=>(i+1)+'. '+name+'\n'+($ (id).value.trim()||'[no notes]')).join('\n\n')+'\n\nCreated locally on your device. No information submitted to the site.\n';}
 $('saveStudy').addEventListener('click',()=>{
  const text=contents();const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download='scripture-study-notes.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2500);$('studyStatus').textContent='Your notes have been prepared for download. Check your Downloads folder.';
 });
 $('printStudy').addEventListener('click',()=>{
  const p=$('passage').value.trim()||'Passage to be filled in';
  const doc=window.open('','_blank','width=780,height=760');
  if(!doc){$('studyStatus').textContent='The browser blocked the print window. Use “Save my notes” instead.';return;}
  // Escape all user-written material to prevent it being interpreted as HTML.
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const text=`<h1>Scripture Study Journal</h1><p><strong>Passage:</strong> ${esc(p)} &nbsp;&nbsp; <strong>Date:</strong> ${esc($('studyDate').value)}</p>`+items.map(([id,name],i)=>`<h2>${i+1}. ${name}</h2><p>${esc($(id).value||'').replace(/\n/g,'<br>')||'_______________________________________________'}</p>`).join('');
  doc.document.open();doc.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Scripture Study Journal</title><style>body{font:16px/1.55 Georgia,serif;margin:40px;color:#142c34}h1{font-size:28px}h2{font-size:18px;border-bottom:1px solid #999;padding-top:14px}p{white-space:normal;overflow-wrap:anywhere}@media print{body{margin:18px}}</style></head><body>'+text+'<p style="font-size:11px;margin-top:25px">BQLibrary - Personal reflection notes</p></body></html>');doc.document.close();doc.focus();doc.print();
 });
 $('studyForm').addEventListener('reset',()=>{$('studyStatus').textContent='Notes cleared from this page.';});
})();
