(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const fmt=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
  const income=$('income'),expense=$('expense');
  const example=$('retExample'),demoButton=$('retDemo');
  const results=$('retResults'),status=$('retStatus');
  function update(){
    const a=income.value.trim(),b=expense.value.trim();
    if(income.validity.badInput||expense.validity.badInput){
      results.classList.add('hidden');
      status.textContent='Enter monthly income and spending as ordinary dollar amounts.';
      return;
    }
    if(a===''||b===''){
      results.classList.add('hidden');
      status.textContent='Enter both monthly amounts; the results will update as you type.';
      return;
    }
    const x=Number(a),y=Number(b);
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>1e9||y>1e9){
      results.classList.add('hidden');
      status.textContent='Enter two valid, non-negative monthly amounts in dollars.';
      return;
    }
    if(income.validity.stepMismatch||expense.validity.stepMismatch){
      results.classList.add('hidden');
      status.textContent='Enter income and spending in dollars and cents.';
      return;
    }
    const balanceCents=Math.round(x*100)-Math.round(y*100);
    const balance=balanceCents/100,shortfall=Math.max(0,-balance);
    results.classList.remove('hidden');
    status.textContent='Your income and spending are shown below, updated as you type. This is simple arithmetic, not a retirement forecast.';
    $('retIncome').textContent=fmt(x);
    $('retExpense').textContent=fmt(y);
    $('retBalance').textContent=(balance<0?'−':'')+fmt(Math.abs(balance));
    $('retKind').textContent=balance<0?'Monthly amount you would need to cover':balance>0?'Amount remaining per month before unexpected expenses':'Income matches spending';
    $('retAnnual').textContent=fmt(Math.max(0,-balanceCents)*12/100);
    $('retFormula').textContent=fmt(x)+' income − '+fmt(y)+' spending = '+(balance<0?fmt(shortfall)+' short per month':balance>0?fmt(balance)+' left per month':'no monthly difference');
    $('retNarrative').textContent=shortfall>0?'At this spending level, you would need '+fmt(shortfall)+' per month beyond the regular income entered. Consider where that money comes from and how withdrawals affect later years.':balance>0?'Based on these entries, income exceeds spending. That does not prove future surprises, inflation, or larger expenses are funded.':'These entries balance before unexpected bills and changes over time.';
  }
  [income,expense].forEach(el=>{el.addEventListener('input',update);el.addEventListener('change',update);});
  demoButton.addEventListener('click',()=>{
    const expanded=demoButton.getAttribute('aria-expanded')==='true';
    example.classList.toggle('hidden',expanded);
    demoButton.setAttribute('aria-expanded',String(!expanded));
    demoButton.textContent=expanded?'Show a separate fictional example':'Hide the fictional example';
  });
  $('gapForm').addEventListener('reset',()=>{
    example.classList.add('hidden');
    demoButton.setAttribute('aria-expanded','false');
    demoButton.textContent='Show a separate fictional example';
    setTimeout(update,0);
  });
  // Optional expense checklist. It is independent until the visitor explicitly uses its total.
  const expenseDialog=$('expenseGuide');
  const expenseOpener=$('openExpenseGuide');
  const expenseInputs=[...expenseDialog.querySelectorAll('.expense-value')];
  const applyBtn=$('applyExpenseTotal');
  const replacePrompt=$('expenseReplacePrompt');
  let guideMonthlyTotal=0;
  let guideReady=false;
  let transferred=false;
  function hideReplace(){ replacePrompt.classList.add('hidden'); }
  function guideRecalculate(){
    hideReplace();
    let monthlyCents=0,annualCents=0,count=0,valid=true;
    for(const field of expenseInputs){
      const raw=field.value.trim();
      if(field.validity.badInput || (raw!=='' && (!Number.isFinite(Number(raw)) || Number(raw)<0 || Number(raw)>100000000 || !field.checkValidity()))){
        valid=false;field.setAttribute('aria-invalid','true');continue;
      }
      field.removeAttribute('aria-invalid');
      if(raw==='')continue;
      count++;
      const cents=Math.round(Number(raw)*100);
      if(field.dataset.period==='annual')annualCents+=cents;
      else monthlyCents+=cents;
    }
    guideMonthlyTotal=(monthlyCents+Math.round(annualCents/12))/100;
    const withinLimit=guideMonthlyTotal<=1e9;
    guideReady=valid && count>0 && withinLimit;
    $('expenseGuideTotal').textContent=valid?fmt(guideMonthlyTotal):'Check your entries';
    $('expenseGuideCount').textContent=count+' of '+expenseInputs.length+' items have amounts';
    $('expenseGuideValidation').textContent=!valid?'Use non-negative dollar amounts with no more than two decimal places.':
      !withinLimit?'The monthly total exceeds the calculator limit of $1 billion.':'';
    applyBtn.disabled=!guideReady;
  }
  function transferTotal(){
    if(!guideReady)return;
    expense.value=guideMonthlyTotal.toFixed(2);
    expense.dispatchEvent(new Event('input',{bubbles:true}));
    transferred=true;
    expenseDialog.close();
  }
  expenseOpener.addEventListener('click',()=>{ expenseDialog.showModal(); $('closeExpenseGuide').focus(); });
  ['closeExpenseGuide','doneExpenseGuide'].forEach(id=>$(id).addEventListener('click',()=>expenseDialog.close()));
  expenseDialog.addEventListener('close',()=>{hideReplace();(transferred?expense:expenseOpener).focus();transferred=false;});
  expenseInputs.forEach(field=>{field.addEventListener('input',guideRecalculate);field.addEventListener('change',guideRecalculate);});
  applyBtn.addEventListener('click',()=>{
    if(!guideReady)return;
    const existing=expense.value.trim();
    if(expense.validity.badInput||(existing!=='' && Number(existing)!==guideMonthlyTotal)){
      $('expenseReplaceMessage').textContent=(expense.validity.badInput?'Your spending field contains an invalid amount':'Your spending field currently says '+fmt(Number(existing)))+'. Replace it with '+fmt(guideMonthlyTotal)+' from the checklist? Your income will not change.';
      replacePrompt.classList.remove('hidden');
      $('confirmExpenseReplace').focus();
    } else transferTotal();
  });
  $('confirmExpenseReplace').addEventListener('click',transferTotal);
  $('cancelExpenseReplace').addEventListener('click',()=>{hideReplace();applyBtn.focus();});
  $('clearExpenseGuide').addEventListener('click',()=>{expenseInputs.forEach(el=>{el.value='';el.removeAttribute('aria-invalid');});guideRecalculate();expenseInputs[0].focus();});
  $('gapForm').addEventListener('reset',()=>{expenseInputs.forEach(el=>{el.value='';el.removeAttribute('aria-invalid');});guideRecalculate();});
  guideRecalculate();
  update();
})();
