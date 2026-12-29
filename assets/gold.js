
(function(){
  const $=id=>document.getElementById(id);
  const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
  const percent=n=>new Intl.NumberFormat('en-US',{style:'percent',maximumFractionDigits:1}).format(n);
  const feeds={gold:null,silver:null};
  const math=window.BQLGoldDecision;
  const catalog=window.BQLBullionCatalog;
  let requestId=0, exampleActive=false;
  const productFields=['productType','productName','productMaker','productYear','productCondition'];
  function show(id,visible){$(id).classList.toggle('hidden',!visible);}
  function selectedOunces(){let v=$('ounces').value;if(v==='unknown')return NaN;return v==='other'?Number($('otherOunces').value):Number(v);}
  function marketSpot(){const metal=$('metal').value;return math.currentQuoteOK(metal,feeds[metal])?feeds[metal]:null;}
  function dateStr(iso){try{return new Date(iso).toLocaleString(undefined,{year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});}catch(e){return iso;}}
  function effectiveSpot(){
    if($('timing').value==='past'||$('manualSpot').checked||(!marketSpot()&&!$('spot').readOnly)){return Number($('spot').value);}
    const q=marketSpot();return q?Number(q.price.toFixed(2)):NaN;
  }
  function refreshControls(){
    const old=$('timing').value==='past';
    const quote=marketSpot();
    if (!old && !$('manualSpot').checked && !quote && $('spot').readOnly) $('spot').value='';
    const manual=old||$('manualSpot').checked||!quote;
    $('manualLabel').classList.toggle('hidden',old);
    $('manualSpot').disabled=old;
    $('spot').readOnly=!manual;
    $('spot').placeholder=old?'Use the metal price on your purchase date':manual?'Enter a verified metal price':'Looking up current price…';
    $('spot').value=!manual&&marketSpot()?marketSpot().price.toFixed(2):$('spot').value;
    if(!manual&&marketSpot()){$('spotHelp').textContent='Filled automatically from Gold API, updated '+dateStr(marketSpot().updatedAt)+'. You may enter your own verified quote using the checkbox.';}
    else if(old){$('spotHelp').textContent="IMPORTANT: Use the metal market price on the DATE YOU BOUGHT. Today's price would give a misleading original premium. Check dated independent records; this site does not have historical data.";}
    else if(!marketSpot()){$('spotHelp').textContent='Automatic prices are unavailable. You may manually type a current reference quote from a source you trust and check its date.';}
    else{$('spotHelp').textContent='Manual price: enter a current independent reference quote in US dollars per troy ounce, not the dealer coin price.';}
    $('timingHint').textContent=old?'We will NOT use today’s price. Enter the price from your original purchase date.':'We will use today’s reference metal price if available.';
    $('priceLabel').textContent=$('priceType').value==='total'?'Seller’s price for ALL the items together (US dollars)':'Seller’s price for ONE item (US dollars)';
    show('otherOuncesWrap',$('ounces').value==='other');show('unknownOunces',$('ounces').value==='unknown');
    update();
  }
  function updateBuybackSearch(){
    if(!$('buybackSearch'))return;
    const showSearch=$('buyback').value.trim()===''&&!$('buyback').validity.badInput;
    show('buybackSearch',showSearch);
    const [type,name,maker,year,condition]=productFields.map(id=>$(id).value.trim());
    const ounces=selectedOunces();
    const identified=showSearch&&type&&name&&maker&&Number.isFinite(ounces)&&ounces>=0.0001&&ounces<=100;
    show('buybackSearchHint',!identified);
    show('buybackLinks',Boolean(identified));
    for(const [id,terms] of [['searchBuyback','dealer buyback sell to dealer'],['searchBuybackPolicy','dealer buyback policy selling fees']]){
      if(!identified){
        $(id).removeAttribute('href');
        continue;
      }
      const product=[name,maker,$('metal').value,type,ounces+' troy oz',year,condition].filter(Boolean).join(' ');
      const url=new URL('https://www.google.com/search');
      url.searchParams.set('q',product+' '+terms);
      $(id).href=url.href;
    }
  }
  function showResults(visible){
    for(const id of ['resultBody','resultsPointer','resultsAfterExample']){
      if($(id))show(id,visible);
    }
  }
  function clearResults(message){showResults(false);$('statusMessage').textContent=message;}
  function update(){
    updateBuybackSearch();
    const qty=Number($('qty').value),ounces=selectedOunces(),spot=effectiveSpot();
    const rawPrice=$('price').value.trim(),price=Number(rawPrice),fees=$('fees').value.trim()===''?0:Number($('fees').value);
    const rawBuy=$('buyback').value.trim(),buyback=Number(rawBuy);
    const proceeds=buyback*qty;
    if($('ounces').value==='unknown'){clearResults('First ask the seller how much actual gold or silver is in each item. You should not have to guess.');return;}
    if(!Number.isSafeInteger(qty)||qty<=0){clearResults('Enter how many items are in the offer (a whole number).');return;}
    if(!Number.isFinite(ounces)||ounces<0.0001){clearResults('Enter at least 0.0001 troy ounce of pure metal per item. If you are unsure, choose “I don’t know.”');return;}
    if(ounces>100){clearResults('That amount of metal per coin is unusually large. For standard gold/silver coins, the weight is often 1, ½, ¼ or ⅒ troy ounce — not a dollar amount. Please check the coin’s fine-metal content on written product information. This calculator does not evaluate oversized items above 100 fine troy ounces.');return;}
    if(!math.spotOK($('metal').value,spot)||$('spot').value.trim()===''){
      clearResults(Number.isFinite(spot)&&spot>0?'Reference price outside supported sanity limits. Check the metal, units and independent price source.':$('timing').value==='past'?'Enter the metal reference price for the date you originally bought the items.':'A current metal reference price is needed. If loading fails, check a trusted source and enter it manually.');return;
    }
    if(rawPrice===''||!Number.isFinite(price)||price<0.01){clearResults('Enter the price that the seller is asking for the item or group of items.');return;}
    if($('fees').validity.badInput||!Number.isFinite(fees)||fees<0){clearResults('Enter a non-negative amount for upfront charges, or leave it blank.');return;}
    if($('buyback').validity.badInput||buyback<0||!Number.isFinite(proceeds)||proceeds>1e14){clearResults('Enter a valid non-negative resale quote, or leave it blank if you have none.');return;}
    const total=($('priceType').value==='total'?price:price*qty)+fees;
    const metal=qty*ounces*spot,extra=total-metal;
    if(!Number.isFinite(total)||!Number.isFinite(metal)||total>1e14||metal>1e14){clearResults('These values are too large to calculate reliably. Please check the numbers.');return;}
    $('mathExplain').textContent='Calculation check:\n' + qty.toLocaleString('en-US') + ' item(s) × ' + ounces.toLocaleString('en-US',{maximumFractionDigits:6}) + ' troy oz of pure metal × ' + money(spot) + ' per troy oz = ' + money(metal) + ' metal-reference value.\n' + (($('priceType').value==='total') ? money(price) + ' quoted for all items' : qty.toLocaleString('en-US') + ' item(s) × ' + money(price) + ' each') + (fees? ' + ' + money(fees) + ' upfront charges' : '') + ' = ' + money(total) + ' total cost.\nTotal cost − reference metal value = ' + money(extra) + '.';
    $('totalPrice').textContent=money(total);
    $('meltValue').textContent=money(metal);
    $('premiumValue').textContent=money(extra);
    $('premiumPercent').textContent=(extra>=0?percent(extra/metal)+' above':' '+percent(-extra/metal)+' below')+' the value of the metal inside the items. Includes any one-time costs entered.';
    $('narrative').textContent=extra>=0
      ?'In simple terms: if the metal inside these items is worth '+money(metal)+' at the reference price, you would pay '+money(total)+'. The extra '+money(extra)+' covers premium and any upfront fees you entered. It does not mean that extra amount can be recovered when selling.'
      :'At the reference metal price, the quoted total is below the calculated metal value. Verify the item’s authenticity, actual fine-metal weight, completeness of fees, and whether this is a firm offer.';
    if(rawBuy===''){
      $('gapValue').textContent='Not known';
      $('gapPercent').textContent='No dealer buyback quote supplied. Metal value alone cannot tell you what a dealer will pay.';
    }else{
      const diff=total-proceeds;
      $('gapValue').textContent=(diff>=0?money(diff)+' less than your cost':money(-diff)+' more than your cost');
      $('gapPercent').textContent='Written offer for all '+qty+' items: '+money(proceeds)+'. Difference: '+percent(Math.abs(diff/total))+' of your upfront cost; excludes any future selling charges.';
    }
    const message=exampleActive
      ?'FICTIONAL EXAMPLE ONLY: gold market reference $2,000 per troy ounce, two half-ounce coins offered at $2,400 each. Replace all sample amounts with your actual quote.'
      :'Here is what the numbers mean. A lower markup is not automatically a good investment; also compare independent resale offers.';
    if($('statusMessage').textContent!==message)$('statusMessage').textContent=message;
    showResults(true);
  }
  async function getPrice(metal){
    const symbol=metal==='gold'?'XAU':'XAG';
    const response=await fetch('https://api.gold-api.com/price/'+symbol,{signal:AbortSignal.timeout(8000),credentials:'omit',referrerPolicy:'no-referrer'});
    if(!response.ok)throw Error('Feed unavailable');
    const data=await response.json();
    if(data?.symbol!==symbol||data?.currency!=='USD'||!math.currentQuoteOK(metal,data))throw Error('Unverified, stale or out-of-range price response');
    return{price:Number(data.price),updatedAt:data.updatedAt};
  }
  async function refresh(){
    const id=++requestId;
    document.dispatchEvent(new CustomEvent('bql-metal-prices',{detail:{loading:true}}));
    $('refreshPrices').disabled=true;
    for(const m of ['gold','silver']){
      $(m+'Live').textContent='Checking…';$(m+'Time').textContent='Contacting market feed';
    }
    const results=await Promise.allSettled([getPrice('gold'),getPrice('silver')]);
    if(id!==requestId)return;
    for(let i=0;i<2;i++){
      const m=i===0?'gold':'silver',r=results[i];
      if(r.status==='fulfilled'){
        feeds[m]=r.value;
        $(m+'Live').textContent=money(r.value.price);
        $(m+'Time').textContent='As of '+dateStr(r.value.updatedAt)+' · USD per troy oz';
      }else{
        if(feeds[m]&&$('metal').value===m&&$('timing').value==='today'&&!$('manualSpot').checked){
          $('spot').value='';
        }
        feeds[m]=null;
        $(m+'Live').textContent='Not available';
        $(m+'Time').textContent='No verified quote — enter a current reference price below';
      }
    }
    $('refreshPrices').disabled=false;
    document.dispatchEvent(new CustomEvent('bql-metal-prices',{detail:{...feeds}}));
    if($('timing').value==='today'&&!$('manualSpot').checked&&marketSpot()){$('spot').value=marketSpot().price.toFixed(2);}
    refreshControls();
  }
  function populateLegacy() {catalog.populate($('legacyCatalog'),$('metal').value);}
  function legacyLeads() {
    const chosen=catalog.items[$('legacyCatalog').value];
    const exact=chosen && $('productName').value===chosen.name && selectedOunces()===chosen.weight && $('metal').value===chosen.metal &&
      $('productType').value===chosen.form && $('productMaker').value===chosen.maker && !$('productYear').value && !$('productCondition').value;
    catalog.leads($('legacyDealerLeads'),exact?chosen:null);
  }
  function clearLegacyProduct() {
    for(const id of productFields) $(id).value='';
    $('ounces').value='unknown'; $('otherOunces').value='';
    for(const id of ['price','fees','buyback']) $(id).value='';
  }
  $('legacyCatalog').addEventListener('change',()=>{
    exampleActive=false;
    clearLegacyProduct();
    const item=catalog.items[$('legacyCatalog').value];
    if(item) {
      $('productType').value=item.form; $('productName').value=item.name; $('productMaker').value=item.maker;
      $('ounces').value=[1,.5,.25,.1].includes(item.weight)?String(item.weight):'other';
      $('otherOunces').value=String(item.weight);
    }
    legacyLeads();refreshControls();
  });
  $('metal').addEventListener('change',()=>{
    $('legacyCatalog').value='';populateLegacy();clearLegacyProduct();legacyLeads();
  });
  for(const id of [...productFields,'ounces','otherOunces']) $(id).addEventListener('input',legacyLeads);
  populateLegacy();
  for(const id of ['qty','price','fees','buyback','spot','otherOunces'])$(id).addEventListener('input',()=>{exampleActive=false;update();});
  for(const id of ['timing','metal','ounces','priceType','manualSpot'])$(id).addEventListener('change',()=>{
    exampleActive=false;
    if(id==='timing'||id==='metal'||(id==='manualSpot'&&!$('manualSpot').checked&&marketSpot()))$('spot').value='';
    refreshControls();
  });
  for(const id of productFields)$(id)?.addEventListener('input',updateBuybackSearch);
  for(const link of document.querySelectorAll('#premiumForm a[href="#price-check"]')){
    link.addEventListener('click',event=>{
      event.preventDefault();
      const heading=$('price-check');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    });
  }
  $('refreshPrices').addEventListener('click',refresh);
  $('showExample').addEventListener('click',()=>{
    exampleActive=true;
    $('legacyCatalog').value='';
    for(const id of productFields){
      if($(id))$(id).value='';
    }
    if($('productType'))$('productType').value='coin';
    $('timing').value='today';$('metal').value='gold';$('qty').value='2';$('ounces').value='0.5';$('priceType').value='percoin';$('price').value='2400';$('fees').value='0';$('buyback').value='';
    $('manualSpot').checked=true;$('spot').value='2000';populateLegacy();legacyLeads();refreshControls();
  });
  $('premiumForm').addEventListener('submit',event=>event.preventDefault());
  $('premiumForm').addEventListener('reset',()=>setTimeout(()=>{
    exampleActive=false;
    populateLegacy();legacyLeads();$('spot').value='';$('price').value='';$('buyback').value='';$('fees').value='';refreshControls();
  },0));
  function expireQuotes(){
    let expired=false;
    for(const metal of ['gold','silver']){
      if(feeds[metal]&&!math.currentQuoteOK(metal,feeds[metal])){
        feeds[metal]=null;expired=true;
        $(metal+'Live').textContent='Not available';
        $(metal+'Time').textContent='Quote expired — refresh or enter a verified reference';
      }
    }
    if(expired){refreshControls();document.dispatchEvent(new CustomEvent('bql-metal-prices',{detail:{...feeds}}));}
  }
  setInterval(expireQuotes,30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)expireQuotes();});
  refreshControls();refresh();
})();
