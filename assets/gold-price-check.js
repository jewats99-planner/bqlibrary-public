(() => {
  'use strict';
  const $ = id => document.getElementById('pc-' + id);
  const root = document.getElementById('purchase-check');
  if (!root) return;
  const legacy = document.getElementById('calculator');
  const comparison = document.getElementById('compare-dealers');
  const math = window.BQLGoldDecision;

  function openLinkedTool(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const tool = [legacy,comparison].find(section=>section.contains(target));
    if (!tool || !tool.hidden) return;
    tool.hidden = false;
    requestAnimationFrame(()=>{
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView();
    });
  }
  document.addEventListener('click',event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) openLinkedTool(anchor.hash);
  });
  window.addEventListener('hashchange',() => openLinkedTool(location.hash));

  let nextField = 0;
  function labelFields(container) {
    for (const group of container.querySelectorAll('.pc-field')) {
      const input = group.querySelector('input, select');
      if (!input.id) input.id = 'pc-field-' + (++nextField);
      group.querySelector('label').htmlFor = input.id;
    }
  }

  // A single disclosure stays open while a mouse or keyboard user explores it.
  let activeInfo = null;
  const infoAt = node => node?.closest?.('.pc-info');
  function positionInfo() {
    if (!activeInfo) return;
    if (!activeInfo.isConnected) { closeInfo(); return; }
    const anchor = activeInfo.querySelector(':scope > summary').getBoundingClientRect();
    const panel = activeInfo.querySelector(':scope > div');
    const left = Math.max(8,Math.min(anchor.left + (anchor.width - panel.offsetWidth) / 2,
      document.documentElement.clientWidth - panel.offsetWidth - 8));
    const roomBelow = innerHeight - anchor.bottom - 8;
    const roomAbove = anchor.top - 8;
    const below = panel.scrollHeight <= roomBelow || roomBelow >= roomAbove;
    panel.style.maxHeight = Math.max(56,below ? roomBelow : roomAbove) + 'px';
    panel.style.left = left + 'px';
    panel.style.top = Math.max(8,below ? anchor.bottom : anchor.top - panel.offsetHeight) + 'px';
  }
  function closeInfo() {
    if (!activeInfo) return;
    activeInfo.open = false;
    activeInfo = null;
  }
  function openInfo(info) {
    if (activeInfo !== info) {
      closeInfo();
      activeInfo = info;
      info.open = true;
    }
    positionInfo();
  }
  root.addEventListener('pointerover',event => {
    const info = infoAt(event.target);
    if (event.pointerType === 'mouse' && info && !info.contains(event.relatedTarget)) openInfo(info);
  });
  root.addEventListener('pointerout',event => {
    if (event.pointerType === 'mouse' && activeInfo && activeInfo.contains(event.target) &&
        !activeInfo.contains(event.relatedTarget)) closeInfo();
  });
  root.addEventListener('focusin',event => {
    if (event.target.matches('.pc-info > summary:focus-visible')) openInfo(event.target.parentElement);
  });
  root.addEventListener('focusout',event => {
    if (activeInfo?.contains(event.target) && !activeInfo.contains(event.relatedTarget)) closeInfo();
  });
  root.addEventListener('click',event => {
    const trigger = event.target.closest('.pc-info > summary');
    if (!trigger) return;
    event.preventDefault();
    const info = trigger.parentElement;
    if (info === activeInfo && event.pointerType !== 'mouse') closeInfo();
    else openInfo(info);
  });
  root.addEventListener('toggle',event => {
    if (activeInfo?.contains(event.target)) positionInfo();
  },true);
  document.addEventListener('pointerdown',event => {
    if (activeInfo && !activeInfo.contains(event.target)) closeInfo();
  });
  document.addEventListener('keydown',event => {
    if (event.key !== 'Escape' || !activeInfo) return;
    if (activeInfo.contains(document.activeElement)) {
      activeInfo.querySelector(':scope > summary').focus({preventScroll:true});
    }
    closeInfo();
  });
  window.addEventListener('resize',positionInfo);
  window.addEventListener('scroll',positionInfo,{passive:true});

  // Only these confirmed dealer product URLs explicitly identify the supported
  // bullion variants. Other variants and unfamiliar URLs stay manual.
  const random = 'random year, ungraded bullion';
  const catalog = {
    'american-gold-eagle-1oz': {metal:'gold', weight:1, variant:random, name:'1 oz American Gold Eagle', urls:[
      'mintbuilder.com/gold-coins/1-oz-american-gold-eagle-random-date',
      'safehavenmetal.com/product/1-oz-gold-eagle-bu-year-varies',
      'monumentmetals.com/random-date-1oz-gold-eagle.html',
      'bullionstandard.com/metal/1-oz-gold-eagle-bu-year-varies-p',
      'sdbullion.com/1-oz-american-gold-eagle-coin-random-year-bu',
      'apmex.com/product/1/1-oz-gold-american-eagle-coin-random-year'
    ]},
    'american-silver-eagle-1oz': {metal:'silver', weight:1, variant:random, name:'1 oz American Silver Eagle', urls:[
      'bullionstandard.com/metal/silver-american-eagle-bu-year-varies-p',
      'safehavenmetal.com/product/silver-american-eagle-bu-year-varies',
      'mintbuilder.com/silver-coins/1-oz-american-silver-eagle-coin-random-year',
      'monumentmetals.com/1-oz-american-silver-eagle-bu-dates-our-choice.html',
      'sdbullion.com/1-oz-american-silver-eagle-coins-random-year',
      'apmex.com/product/23331/1-oz-american-silver-eagle-coin-bu-random-year'
    ]},
    'silver-bar-10oz-rcm': {metal:'silver',weight:10,variant:'standard bullion bar',name:'10 oz Royal Canadian Mint Silver Bar',urls:[
      'monumentmetals.com/royal-canadian-mint-rcm-10-oz-silver-bar.html',
      'sdbullion.com/10-oz-rcm-silver-bar-9999-fine'
    ]},
    'gold-bar-pamp-fortuna-1oz': {metal:'gold',weight:1,variant:'Veriscan in assay card',name:'1 oz PAMP Suisse Lady Fortuna Gold Bar',urls:[
      'apmex.com/product/82236/1-oz-gold-bar-pamp-lady-fortuna-veriscan-in-assay'
    ]},
    'silver-maple-leaf-1oz-2026': {metal:'silver',weight:1,variant:'uncirculated bullion',name:'2026 1 oz Canadian Silver Maple Leaf',urls:[
      'sdbullion.com/2026-1-oz-canadian-maple-leaf-silver-coin',
      'summitmetals.com/products/2026-1-oz-canadian-silver-maple-leaf-bu',
      'goldeneaglecoin.com/item/2026-silver-maple-leaf-1-oz-uncirculated'
    ]}
  };
  // All 40 selectable products share one catalog with the legacy Good Price Check.
  // Automatic provider SKUs remain restricted to proven exact-product variants.
  const sharedCatalog = window.BQLBullionCatalog || [];
  const providerSkuFor = {'bql-gold-1':'american-gold-eagle-1oz','bql-silver-1':'american-silver-eagle-1oz'};
  for (const item of sharedCatalog) {
    const providerSku = providerSkuFor[item.id];
    catalog[item.id] = {...item,variant:item.variant,providerSku:providerSku || null};
  }
  const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  const ounces = new Intl.NumberFormat('en-US',{maximumFractionDigits:6});
  const dateTime = new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeStyle:'short'});
  const paymentLabels = {bank:'check or wire',card:'credit card',other:'other or unspecified payment'};
  const sourceUrl = 'https://bullionpricecheck.com';
  const today = () => new Date().toLocaleDateString('en-CA');
  const signed = amount => (amount >= 0 ? '+' : '−') + usd.format(Math.abs(amount));
  const date = value => new Date(value).toLocaleDateString('en-US',{timeZone:'UTC'});
  const validNumber = input => input.value !== '' && input.validity.valid ? input.valueAsNumber : null;
  const field = (line,key) => line.querySelector('[data-field="' + key + '"]');
  const value = (line,key) => field(line,key).value.trim();
  const number = (line,key) => validNumber(field(line,key));
  const choice = name => root.querySelector('input[name="pc-' + name + '"]:checked')?.value;
  const lines = () => [...$('lines').children];
  let nextLine = 0;
  let feeds = {loading:true};
  const records = new Map();
  const historyCache = new Map();
  const historyProvider = 'https://alyawmgold.com/';
  let historyRetryAfter = 0;

  function element(tag,content,parent,className) {
    const node = document.createElement(tag);
    if (content) node.textContent = content;
    if (className) node.className = className;
    parent?.append(node);
    return node;
  }
  function https(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function link(parent,text,url) {
    const node = element('a',text,parent);
    Object.assign(node,{href:url,target:'_blank',rel:'noopener noreferrer'});
    return node;
  }
  function searchLink(node,terms) {
    node.hidden = !terms;
    if (terms) node.href = 'https://www.google.com/search?q=' + encodeURIComponent(terms);
    else node.removeAttribute('href');
  }
  function sourceText(parent,source) {
    const url = https(source);
    if (url) link(parent,'Open source',url.href);
    else element('span',source,parent);
  }
  function product(line) {
    if (!line) return {};
    const sku = value(line,'catalog');
    const item = catalog[sku];
    const description = item ? item.name + ' · ' + item.variant : value(line,'description');
    const metal = value(line,'metal');
    const details = !item && choice('mode') === 'detailed'
      ? ['mint','year','condition','size','purity','form'].map(key => value(line,key)).filter(Boolean) : [];
    const fineWeight=number(line,'weight');
    const verifiedVariant=item && fineWeight !== null && Math.abs(fineWeight-item.weight)<0.00000001;
    return {sku, providerSku:verifiedVariant ? (item.providerSku || (item.urls ? sku : null)) : null, description, metal, weight:fineWeight,
      terms:description ? [description,...details,metal].join(' ') : ''};
  }
  function addLine() {
    const line = $('line-template').content.firstElementChild.cloneNode(true);
    labelFields(line);
    line.dataset.id = String(++nextLine);
    field(line,'date').max = today();
    field(line,'altDate').max = today();
    $('lines').append(line);
    populateProducts(line);
    populateAlternative(line);
    line.querySelector('.pc-remove').addEventListener('click',() => {
      records.delete(line.dataset.id);
      line.remove();
      sync();
      $('add-line').focus();
    });
    line.querySelector('[data-history-fetch]').addEventListener('click',() => lookupHistory(line));
    return line;
  }
  function populateProducts(line) {
    const select = field(line,'catalog');
    const was = select.value;
    select.length = 1;
    for (const item of sharedCatalog) {
      if (item.metal === value(line,'metal')) select.add(new Option(item.name,item.id));
    }
    select.value = [...select.options].some(option => option.value === was) ? was : '';
  }
  function populateAlternative(line) {
    const select=field(line,'altCatalog');
    if (!select) return;
    const old=select.value;
    select.length=1;
    for(const item of sharedCatalog) if(item.metal===value(line,'metal'))select.add(new Option(item.name,item.id));
    select.value=[...select.options].some(o=>o.value===old)?old:'';
    if(!select.value){field(line,'altProduct').value='';field(line,'altWeight').value='';}
  }
  function chooseAlternative(line) {
    const item=catalog[value(line,'altCatalog')];
    if(!item)return;
    field(line,'altProduct').value=item.name;
    field(line,'altWeight').value=String(item.weight);
  }
  function activeLines() {
    const all = lines();
    return choice('timing') === 'past' && choice('mode') === 'detailed' ? all : all.slice(0,1);
  }
  function activeLine() {
    return activeLines().find(line => line.dataset.id === $('lookup-line').value);
  }
  function stateFor(line,item) {
    const key = JSON.stringify([item.sku,item.terms,item.weight]);
    if (!records.has(line.dataset.id)) records.set(line.dataset.id,new Map());
    const products = records.get(line.dataset.id);
    if (!products.has(key)) products.set(key,{quotes:[],checkout:new Map(),lookup:null});
    return products.get(key);
  }
  function sync() {
    const mode = choice('mode');
    const timing = choice('timing');
    $('timing').hidden = !mode;
    $('workspace').hidden = !mode || !timing;
    if ($('workspace').hidden) return;
    const past = timing === 'past';
    const detailed = mode === 'detailed';
    const active = activeLines();
    $('plan').hidden = past;
    $('planned-quantity-row').hidden = !detailed;
    $('quoted-price').hidden = past;
    $('add-line').hidden = !past || !detailed;
    for (const [index,line] of lines().entries()) {
      line.hidden = !active.includes(line);
      const item = product(line);
      line.querySelector('legend').textContent = past ? 'Invoice item ' + (index + 1) : 'Product to compare';
      field(line,'description').readOnly = Boolean(item.sku);
      field(line,'weight').readOnly = false;
      if (item.sku) field(line,'description').value = item.description;
      line.querySelector('[data-detail]').hidden = !detailed || Boolean(item.sku);
      line.querySelector('[data-past]').hidden = !past;
      line.querySelector('[data-alternative-note]').textContent = past
        ? 'Use a retail observation from the purchase date, or mark your own assumption. The comparison uses the same metal and what you originally paid.'
        : 'Compare the same metal with a separately sourced ordinary bullion product. Your budget or the quoted total sets the purchase amount.';
      line.querySelector('.pc-remove').hidden = index === 0;
      const purchaseDate = value(line,'date');
      if (line.dataset.historyProvider && line.dataset.historyProvider !== item.metal + ':' + purchaseDate) {
        field(line,'historical').value = '';
        field(line,'historicalSource').value = '';
        delete line.dataset.historyProvider;
        delete line.dataset.reference;
        line.querySelector('[data-history-status]').textContent = 'The date or metal changed. Look up the new date or enter another dated source.';
      }
      searchLink(line.querySelector('[data-history-link]'),purchaseDate
        ? item.metal + ' historical spot price ' + purchaseDate + ' USD per troy ounce' : '');
    }
    const previous = $('lookup-line').value;
    $('lookup-line').replaceChildren(...active.map((line,index) =>
      new Option('Item ' + (index + 1) + (product(line).description ? ' · ' + product(line).description : ''),line.dataset.id)));
    if (active.some(line => line.dataset.id === previous)) $('lookup-line').value = previous;
    $('lookup-line-row').hidden = active.length < 2;
    renderReference();
    renderDealers();
  }
  function currentPrice(metal) {
    const quote = feeds[metal];
    if (feeds.loading || !math.currentQuoteOK(metal,quote)) return null;
    return quote;
  }
  // Resolve one reference for the written quote and all of its budget calculations.
  // An invalid manual reference must not silently fall back to the live feed.
  function writtenQuoteReference(item) {
    const manual = $('quoted-spot').value.trim() !== '';
    const source = $('quoted-spot-source').value.trim();
    const entered = validNumber($('quoted-spot'));
    if (manual) return {manual,source,price:source && math.spotOK(item.metal,entered) ? entered : null};
    return {manual:false,source:'Gold API live reference',price:currentPrice(item.metal)?.price ?? null};
  }
  function purchaseKey(item) {
    return JSON.stringify([item.sku,item.terms,item.weight]);
  }
  function sourceLine(parent,title,source) {
    sourceText(element('p',title + ': ',parent),source);
  }
  function renderAlternative(parent,line,budget,originalOunces,purchaseDate) {
    const productName = value(line,'altProduct');
    const kind = value(line,'altKind');
    const source = value(line,'altSource');
    const observed = value(line,'altDate');
    const retail = number(line,'altUnit');
    const fees = number(line,'altFees'), weight = number(line,'altWeight');
    const result = originalOunces === null
      ? math.affordability({budget,unit:retail,fees,weight})
      : math.historicalAlternative({paid:budget,actualOunces:originalOunces,unit:retail,fees,alternativeWeight:weight});
    if (!productName && !kind && retail === null) return;
    element('h4',purchaseDate ? 'What the same money could have purchased' : 'Ordinary bullion alternative',parent);
    const comparisonDate = purchaseDate || today();
    const documented = kind === 'documented' && source && observed === comparisonDate;
    if (!result || result.ounces === null || !productName || (!documented && kind !== 'assumed')) {
      element('p','Enter the alternative name, retail price, fine-metal weight and fees. Documented prices need a source dated ' +
        comparisonDate + '. You can also label your own assumption.',parent);
      return;
    }
    element('p',productName + ' · ' + (documented ? 'User-entered documented retail price · ' + date(observed) : 'Hypothetical user-entered assumption') +
      ' · ' + usd.format(retail) + ' per item',parent);
    if (source) sourceLine(parent,'Retail source',source);
    element('p',result.quantity + ' whole item(s) · ' + ounces.format(result.ounces) + ' fine troy oz · ' +
      usd.format(result.cost) + ' total acquisition cost · ' + usd.format(result.remaining) + ' unspent',parent);
    if (originalOunces !== null) {
      const delta = result.ounceDifference;
      element('p',ounces.format(Math.abs(delta)) + (delta < 0 ? ' fewer' : ' additional') +
        ' fine troy oz relative to the original product.',parent);
    }
  }
  function renderWrittenQuote(output,line,item,budget,reference) {
    const entry = $('quoted-price');
    const keyed = entry.dataset.product;
    const unit = validNumber($('quoted-unit'));
    if (unit === null) { renderAlternative(output,line,budget,null); return; }
    if (keyed !== purchaseKey(item) || !item.description || !item.weight) {
      element('p','Identify the exact product and confirm its quote again after changing the product.',output);
      return;
    }
    const fees = validNumber($('quoted-fees'));
    const quantity = validNumber($('quoted-count'));
    const source = $('quoted-source').value.trim();
    const buybackSource = $('quoted-buyback-source').value.trim();
    const {price:spot,manual,source:referenceSource} = reference;
    const result = math.purchase({unit,fees,quantity,weight:item.weight,spot,metal:item.metal,
      buyback:buybackSource ? validNumber($('quoted-buyback')) : null});
    element('h3','Your entered dealer quote',output);
    if (!result) {
      element('p','Enter a valid quantity and confirmed fees, including zero when applicable.',output);
      return;
    }
    if (source) sourceLine(output,'User-entered quote source',source);
    else element('p','User-entered price. Source unconfirmed.',output);
    element('p',usd.format(result.cost) + ' total acquisition cost · ' + usd.format(result.fees) + ' in fees · ' +
      ounces.format(result.ounces) + ' fine troy oz',output);
    if (result.metalValue !== null) {
      element('p',usd.format(result.metalValue) + ' metal reference value · ' + signed(result.premium) +
        ' above spot (' + result.premiumPercent.toFixed(1) + '%)',output);
      element('p','Spot used for this quote: ' + usd.format(spot) + ' per fine troy oz (' + (manual ? 'manual reference' : 'live reference') + ').',output);
      if (manual) sourceLine(output,'User-entered spot reference',referenceSource);
    } else element('p','Metal reference and premium unavailable. Check the source, metal, units and supported price limits, or clear the manual price to use the live feed.',output);
    element('p','Break-even requires ' + usd.format(result.breakEven) + ' in net resale proceeds.',output);
    if (result.buybackGap !== null) {
      sourceLine(output,'User-entered written buyback evidence',buybackSource);
      element('p','Acquisition cost minus documented net buyback: ' + signed(result.buybackGap),output);
    } else element('p','Buyback spread needs a dated written quote for the same items and quantity.',output);
    if (budget !== null) affordability(output,item,unit,fees,quantity,reference);
    const isBudget = choice('timing') === 'budget';
    const budgetQuote = isBudget ? math.affordability({budget,unit,fees,limit:quantity,weight:item.weight}) : null;
    renderAlternative(output,line,isBudget ? budget : result.cost,isBudget ? budgetQuote?.ounces ?? null : result.ounces);
  }
  async function lookupHistory(line) {
    const button = line.querySelector('[data-history-fetch]');
    const status = line.querySelector('[data-history-status]');
    const purchaseDate = value(line,'date');
    const metal = value(line,'metal');
    const key = metal + ':' + purchaseDate;
    const initial = [value(line,'historical'),value(line,'historicalSource')];
    if (!math.calendarDate(purchaseDate) || purchaseDate > today()) {
      status.textContent = 'Enter a valid purchase date on or before today.';
      return;
    }
    if (Date.now() < historyRetryAfter) {
      status.textContent = 'The provider requested a pause. Try again later or enter an independent dated source.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Checking ' + purchaseDate + '…';
    try {
      const url = new URL('api/v1/history',historyProvider);
      url.search = new URLSearchParams({metal:math.symbols[metal],interval:'daily',from:purchaseDate,to:purchaseDate});
      let cached = historyCache.get(key);
      if (!cached || Date.now() >= cached.expiry) {
        const promise = fetch(url,{signal:AbortSignal.timeout(8000),credentials:'omit',referrerPolicy:'no-referrer'})
          .then(response => {
            if (response.status === 429) {
              const retry = response.headers.get('Retry-After');
              const delay = retry && /^\d+$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
              historyRetryAfter = Date.now() + Math.max(300000,Number.isFinite(delay) ? delay : 0);
            }
            if (!response.ok) throw Error('Historical feed unavailable');
            return response.json();
          }).then(data => math.historicalObservation(data,metal,purchaseDate))
          .catch(() => ({status:'unavailable'}));
        cached = {promise,expiry:Date.now() + 300000};
        historyCache.set(key,cached);
      }
      const observation = await cached.promise;
      if (!line.isConnected || key !== value(line,'metal') + ':' + value(line,'date') ||
          initial[0] !== value(line,'historical') || initial[1] !== value(line,'historicalSource')) {
        status.textContent = 'Inputs changed during lookup. Retrieve again for the current date and metal.';
        return;
      }
      if (observation.status !== 'ok') {
        const reason = {closed:'The source does not supply an eligible trading-day observation.',
          missing:'The source returned no observation for this date.',invalid:'The historical response did not match the date, metal, or USD units.',
          unavailable:'The historical price source could not be reached.'};
        status.textContent = reason[observation.status] + ' Enter an independent dated price and source.';
        return;
      }
      field(line,'historical').value = String(observation.price);
      field(line,'historicalSource').value = historyProvider;
      line.dataset.reference = key;
      line.dataset.historyProvider = key;
      status.textContent = 'Exact-date daily reference found for ' + purchaseDate + '.';
      sync();
    } finally {
      button.disabled = false;
    }
  }
  function renderReference() {
    const output = $('summary');
    output.replaceChildren();
    const status = $('spot-source');
    status.replaceChildren();
    link(status,'Gold API','https://gold-api.com/');
    element('span',' · Current USD per fine troy ounce. ',status);
    if (feeds.loading) element('span','Checking gold and silver…',status);
    for (const metal of ['gold','silver']) {
      if (feeds.loading) break;
      const quote = currentPrice(metal);
      element('span',(metal === 'gold' ? 'Gold' : 'Silver') + ': ' +
        (quote ? usd.format(quote.price) + ' (' + dateTime.format(new Date(quote.updatedAt)) + ')' : 'verified price unavailable') + '. ',status);
    }
    $('download-check').hidden = false;
    if (choice('timing') !== 'past') {
      const budget = validNumber($('budget'));
      const line = lines()[0], item = product(line);
      const reference = writtenQuoteReference(item);
      // Do not apply a manual reference associated with a different product.
      const matching = $('quoted-price').dataset.product === purchaseKey(item);
      const usable = reference.manual && !matching ? null : reference.price;
      element('h3','What your budget represents at ' + (reference.manual ? 'the manual spot reference' : 'live spot'),output);
      element('p',budget !== null && usable !== null
        ? ounces.format(budget / usable) + ' fine troy ounces at ' + usd.format(usable) + ' per fine troy oz for ' + usd.format(budget) + '.'
        : reference.manual
          ? 'Enter a budget, confirm the exact product and quote, and provide a valid manual spot price and source.'
          : 'Enter a budget and choose a metal with an available spot price.',output);
      element('p','This is a theoretical weight before premiums and fees. The separate dealer listings use live spot references.',output,'fine');
      renderWrittenQuote(output,line,item,budget,reference);
      element('p','Metal content is one reference point. Seek a qualified numismatic appraisal for a collectible or graded coin when its market value matters.',output,'fine');
      return;
    }
    const totals = {paid:0,then:0,now:0};
    const complete = {paid:true,then:true,now:true};
    for (const [index,line] of activeLines().entries()) {
      const item = product(line);
      const quantity = number(line,'quantity');
      const weight = quantity && item.weight ? quantity * item.weight : null;
      const purchaseDate = value(line,'date');
      const datedSpot = number(line,'historical');
      const datedSource = value(line,'historicalSource');
      const sameReference = line.dataset.reference === item.metal + ':' + purchaseDate;
      const now = currentPrice(item.metal);
      const amounts = {paid:number(line,'paid'),
        then:weight && purchaseDate && field(line,'date').validity.valid && sameReference && math.spotOK(item.metal,datedSpot) && datedSource ? weight * datedSpot : null,
        now:weight && now ? weight * now.price : null};
      element('h3',item.description || 'Invoice item ' + (index + 1),output);
      const compare = element('div',null,output,'pc-grid pc-invoice-results');
      const actual = element('div',null,compare);
      const alternative = element('div',null,compare);
      element('h4','What I actually bought',actual);
      if (value(line,'originalDealer')) element('p','Original dealer: ' + value(line,'originalDealer'),actual);
      element('p',weight ? quantity + ' item(s) · ' + ounces.format(weight) + ' total fine troy oz' : 'Enter item quantity and fine-metal weight.',actual);
      element('p','Amount originally paid: ' + (amounts.paid === null ? 'enter the amount on your invoice' : usd.format(amounts.paid)),actual);
      const includedFees = number(line,'includedFees');
      if (includedFees !== null) element('p',amounts.paid !== null && includedFees > amounts.paid
        ? 'Included fees cannot exceed the amount paid.' : 'Fees included in that total: ' + usd.format(includedFees),actual);
      if (amounts.then !== null) {
        const fetched = line.dataset.historyProvider === item.metal + ':' + purchaseDate;
        const note = element('p','Purchase-date metal value: ' + usd.format(amounts.then) + ' · ' + date(purchaseDate) + ' · ',actual);
        if (fetched) link(note,'Data by AlyawmGold (daily reference)',historyProvider);
        else {
          element('span','User-entered reference: ',note);
          sourceText(note,datedSource);
        }
      } else element('p','Purchase-date metal value unavailable. Enter the date, spot price and source for that metal and date.',actual);
      element('p','Current metal reference value: ' + (amounts.now === null ? 'unavailable' : usd.format(amounts.now)),actual);
      difference(actual,'Paid minus purchase-date metal value',amounts.paid,amounts.then);
      difference(actual,'Current metal value minus amount paid',amounts.now,amounts.paid);
      if (!purchaseDate || !field(line,'date').validity.valid || !value(line,'altProduct')) {
        element('h4','What the same money could have purchased',alternative);
        element('p','Enter an alternative retail price for the purchase date, or label an assumption.',alternative);
      } else renderAlternative(alternative,line,amounts.paid,weight,purchaseDate);
      for (const key of Object.keys(totals)) {
        totals[key] += amounts[key] ?? 0;
        if (amounts[key] === null) complete[key] = false;
      }
    }
    if (activeLines().length > 1) {
      element('h3','Invoice totals',output);
      for (const [key,label] of Object.entries({paid:'Amount paid',then:'Purchase-date metal value',now:'Current metal reference value'})) {
        element('p',label + ': ' + (complete[key] ? usd.format(totals[key]) : 'incomplete'),output);
      }
      if (complete.paid && complete.then) difference(output,'Paid minus purchase-date metal value',totals.paid,totals.then);
      if (complete.paid && complete.now) difference(output,'Current metal value minus amount paid',totals.now,totals.paid);
    }
  }
  function difference(output,label,first,second) {
    if (first !== null && second !== null) element('p',label + ': ' + signed(first - second),output);
  }

  const dealerKey = name => name.toLowerCase().replace(/[^a-z0-9]/g,'');
  const recent = value => {
    const age = Date.now() - Date.parse(value);
    return age >= -5 * 60e3 && age <= 120 * 60e3;
  };
  function priceResponse(data,item) {
    const validProduct = data?.product?.slug === item.providerSku && data.product?.metal === item.metal && data.product.troy_oz === item.weight;
    const credit = https(data.source_url);
    if (!validProduct || !credit || credit.origin !== sourceUrl || !recent(data.data_as_of) ||
        data.freshness?.prices_stale !== false || !recent(data.freshness.prices_asof) ||
        !Array.isArray(data.dealers) || !Array.isArray(data.dealers_unavailable)) {
      throw new Error('Invalid or stale dealer response');
    }
    const checked = new Set();
    const unavailable = new Set();
    const soldOut = new Set();
    const entries = new Map();
    for (const row of data.dealers) {
      if (typeof row.dealer !== 'string' || !dealerKey(row.dealer)) continue;
      const key = dealerKey(row.dealer);
      if (!recent(row.checked)) { unavailable.add(key); continue; }
      checked.add(key);
      const url = https(row.dealer_url);
      const identity = url && url.hostname.replace(/^www\./,'') + url.pathname.replace(/\/$/,'');
      if (!url || url.port || url.search || url.hash || !catalog[item.sku].urls.includes(identity) || row.stock_status !== 'in_stock' || key === 'agatemetals') continue;
      if (!math.advertisedPriceOK(item.metal,item.weight,row.price_usd) || row.payment_basis !== 'check_or_wire') { unavailable.add(key); checked.delete(key); continue; }
      if (!entries.has(key)) entries.set(key,{row:{...row,card_price_usd:math.advertisedPriceOK(item.metal,item.weight,row.card_price_usd)?row.card_price_usd:null},url:url.href});
    }
    for (const row of data.dealers_unavailable) {
      if (typeof row.dealer !== 'string' || !dealerKey(row.dealer)) continue;
      const key = dealerKey(row.dealer);
      if (row.stock_status === 'out_of_stock' && recent(row.checked)) {
        checked.add(key);
        soldOut.add(row.dealer);
      } else unavailable.add(key);
    }
    for (const key of checked) unavailable.delete(key);
    return {checked,unavailable,soldOut,entries,credit:credit.href,asOf:data.data_as_of,pricesAsOf:data.freshness.prices_asof};
  }
  async function getDealers() {
    const line = activeLine();
    const item = product(line);
    if (!item.providerSku) return;
    const state = stateFor(line,item);
    if (state.lookup?.status === 'loading') return;
    const attempt = {status:'loading'};
    state.lookup = attempt;
    renderDealers();
    try {
      const response = await fetch(sourceUrl + '/api/v1/prices/' + encodeURIComponent(item.providerSku),{
        signal:AbortSignal.timeout(8000),credentials:'omit',referrerPolicy:'no-referrer'
      });
      if (!response.ok) throw new Error('Dealer feed unavailable');
      attempt.data = priceResponse(await response.json(),item);
      attempt.status = 'complete';
    } catch {
      attempt.status = 'failed';
    }
    if (activeLine() === line && stateFor(line,product(line)) === state) renderDealers();
  }
  function visibleRetail(entry,payment) {
    const price=payment === 'card' ? entry.row.card_price_usd : payment === 'bank' ? entry.row.price_usd : null;
    return typeof price === 'number' && Number.isFinite(price) && price >= 0.01 && price <= 100000000 ? price : null;
  }
  function coverage(output,retail,buyback,checked,unavailable,looked) {
    output.replaceChildren();
    for (const [count,label] of [
      [retail,'Separate dealers selling this exact product'],
      [buyback,'Separate dealers with documented buyback prices'],
      [checked,'Dealer sources checked successfully'],
      [unavailable,'Sources failed or unavailable']
    ]) {
      const row = element('p',null,output);
      element('strong',String(count),row);
      element('span',label,row);
    }
    let warning = '';
    if (retail <= 2) warning += retail === 0
      ? (looked ? 'No confirmed exact-product retail matches in these checks. ' : 'No exact-product retail matches recorded yet. ')
      : 'Limited retail coverage: only ' + retail + ' dealer' + (retail === 1 ? '' : 's') + ' found. ';
    if (buyback <= 2) warning += buyback === 0 ? 'No documented buyback sources recorded yet. '
      : 'Limited buyback coverage: only ' + buyback + ' dealer' + (buyback === 1 ? '' : 's') + ' documented. ';
    if (unavailable) warning += 'Coverage is incomplete because some sources were unavailable. ';
    if (warning) element('p',warning + 'Counts cover accessible sources and records. Missing matches do not determine the item’s value or whether it can be sold.',output,'pc-warning');
  }

  let renderedFreshness = '';
  function freshnessSignature() {
    const line = activeLine();
    if (!line || $('workspace').hidden) return '';
    const data = stateFor(line,product(line)).lookup?.data;
    if (!data) return '';
    return JSON.stringify([recent(data.asOf),recent(data.pricesAsOf),
      [...data.entries.values()].map(entry=>recent(entry.row.checked))]);
  }
  function renderDealers() {
    const line = activeLine();
    if (!line || $('workspace').hidden) return;
    const item = product(line);
    const state = stateFor(line,item);
    const past = choice('timing') === 'past';
    const payment = past ? 'bank' : $('payment').value;
    const lookup = state.lookup;
    renderedFreshness = freshnessSignature();
    const live = lookup?.data && recent(lookup.data.asOf) && recent(lookup.data.pricesAsOf) ? lookup.data : null;
    const status = $('search-status');
    status.replaceChildren();
    $('search').disabled = !item.providerSku || lookup?.status === 'loading';
    searchLink($('retail-search'),item.terms && item.terms + ' dealer retail price');
    searchLink($('buyback-search'),item.terms && item.terms + ' written dealer buyback offer');
    if (!item.providerSku) status.textContent = 'This product is in the common bullion catalog, but the live provider does not verify this exact variant. Use the independent dealer search links or record a dated dealer quote; no automatic price is claimed.';
    else if (!lookup) status.textContent = 'Ready to request current advertised prices for the selected variant.';
    else if (lookup.status === 'loading') status.textContent = 'Requesting current dealer prices…';
    else if (lookup.status === 'failed' || !live) status.textContent = 'Dealer feed unavailable or out of date. This search could not establish which dealers have matches. You can enter written dealer quotes below.';
    else {
      link(status,'Data by Bullion Price Check',live.credit);
      element('span',' · Feed as of ' + dateTime.format(new Date(live.asOf)) +
        '. We show up to five advertised prices. The provider may earn dealer commissions. We exclude Agate Metals from automated retail comparisons because the provider’s operator works there. We count each dealer name once. Other ownership links have not been verified.',status);
      if (live.soldOut.size) element('span',' Sold out at the time of the source check: ' + [...live.soldOut].join(', ') + '.',status);
    }
    const checked = new Set(live?.checked);
    const unavailable = new Set(live?.unavailable);
    if (lookup?.status === 'failed' || (lookup?.status === 'complete' && !live)) unavailable.add('provider:bullionpricecheck');
    const retail = new Set();
    const buyback = new Set();
    const output = $('dealer-results');
    output.replaceChildren();
    const entries = [...(live?.entries.values() || [])].filter(entry => {
      if (recent(entry.row.checked)) return true;
      const key = dealerKey(entry.row.dealer);
      unavailable.add(key);
      checked.delete(key);
      return false;
    });
    entries.sort((a,b) => (visibleRetail(a,payment) ?? Infinity) - (visibleRetail(b,payment) ?? Infinity));
    for (const entry of entries) retail.add(dealerKey(entry.row.dealer));
    for (const entry of entries.slice(0,5)) renderAdvertised(output,state,item,entry,payment,past);
    for (const quote of state.quotes) {
      const key = dealerKey(quote.dealer);
      if (quote.kind === 'unavailable') unavailable.add(key);
      else checked.add(key);
      if (quote.kind === 'retail' && quote.observed === today()) retail.add(key);
      if (quote.kind === 'buyback') buyback.add(key);
      renderManual(output,line,item,state,quote,payment,past);
    }
    for (const key of checked) unavailable.delete(key);
    coverage($('coverage'),retail.size,buyback.size,checked.size,unavailable.size,Boolean(live || checked.size));
  }
  function renderAdvertised(output,state,item,entry,payment,past) {
    const {row,url} = entry;
    const box = element('article',null,output,'pc-quote');
    element('h3',row.dealer,box);
    const price = visibleRetail(entry,payment);
    element('p','Advertised retail · checked ' + dateTime.format(new Date(row.checked)),box);
    link(box,'Open original dealer listing',url);
    if (!Number.isFinite(price) || price <= 0) {
      element('p','No comparable price for ' + paymentLabels[payment] + '.',box);
      return;
    }
    element('p',usd.format(price) + ' per item · ' + paymentLabels[payment],box);
    premium(box,item,price,'Advertised premium');
    if (past) return;
    element('p','Confirm that the same price and mandatory fees apply from one item up to the quantity you enter. For tiered prices or minimum orders, confirm the total directly with the dealer.',box,'fine');
    const key = dealerKey(row.dealer) + ':' + payment + ':' + price;
    const confirmed = state.checkout.get(key) || {};
    const group = element('div',null,box,'pc-fields');
    const fees = checkoutField(group,'Mandatory fees (USD)',0,0.01,100000000,confirmed.fees,'fees');
    const limit = checkoutField(group,'Quantity covered',1,1,1000000,confirmed.limit,'limit');
    const results = element('div',null,box);
    function update() {
      const amounts = {fees:validNumber(fees),limit:validNumber(limit)};
      state.checkout.set(key,amounts);
      results.replaceChildren();
      affordability(results,item,price,amounts.fees,amounts.limit);
    }
    fees.addEventListener('input',update);
    limit.addEventListener('input',update);
    update();
  }
  function checkoutField(parent,title,min,step,max,value,helpName) {
    const group = element('div',null,parent,'pc-field');
    const header = element('div',null,group,'pc-field-label');
    const label = element('label',title,header);
    const help = quoteForm.elements[helpName].closest('.pc-field').querySelector('.pc-info').cloneNode(true);
    help.open = false;
    header.append(help);
    const input = element('input',null,group);
    Object.assign(input,{id:'pc-field-' + (++nextField),type:'number',min,step,max,value:value ?? ''});
    label.htmlFor = input.id;
    return input;
  }
  function premium(parent,item,price,label,quantity = 1,reference = null) {
    const spot = reference ? reference.price : currentPrice(item.metal)?.price;
    const basis = reference?.manual ? 'manual quote spot' : 'live spot';
    const melt = math.spotOK(item.metal,spot) && item.weight && quantity * item.weight * spot;
    if (!melt) {
      if (reference) element('p',label + ' unavailable: supply a valid ' + basis + ' reference.',parent,'fine');
      return;
    }
    element('p',label + ' (' + basis + '): ' + signed(price - melt) + ' (' + ((price / melt - 1) * 100).toFixed(1) + '%)',parent);
  }
  function affordability(parent,item,price,fees,limit,reference = null) {
    const budget = validNumber($('budget'));
    if (fees === null || limit === null) {
      element('p','Budget comparison needs a budget, confirmed fees (including zero) and the quantity covered.',parent,'fine');
      return;
    }
    const planned = choice('mode') === 'detailed' ? validNumber($('planned-quantity')) : null;
    if (planned) {
      if (planned <= limit) {
        const plan = math.purchase({unit:price,fees,quantity:planned,weight:item.weight || 1});
        if (plan) element('p','Total for your planned ' + planned + ': ' + usd.format(plan.cost) +
          (budget !== null && plan.cost > budget ? ' · above budget' : ''),parent);
      } else element('p','Your planned quantity exceeds what this quote covers.',parent);
    }
    if (budget === null) return;
    const result = math.affordability({budget,unit:price,fees,limit,weight:item.weight});
    if (!result) return;
    const {quantity:max,cost} = result;
    element('p',max + ' whole item' + (max === 1 ? '' : 's') +
      (result.ounces !== null ? ' · ' + ounces.format(result.ounces) + ' fine troy oz' : ''),parent);
    element('p','Mandatory fees: ' + usd.format(result.fees) + ' · Total acquisition cost: ' + usd.format(cost),parent);
    element('p','Remaining budget: ' + usd.format(result.remaining),parent);
    if (max) premium(parent,item,cost,'All-in premium',max,reference);
  }
  function renderManual(output,line,item,state,quote,payment,past) {
    const box = element('article',null,output,'pc-quote');
    element('h3',quote.dealer,box);
    const types = {retail:'Retail asking price',buyback:'Written dealer buyback',sale:'Completed sale',
      nomatch:'Source checked, no exact match',unavailable:'Source unavailable'};
    element('p',types[quote.kind] + ' · User-entered evidence · ' + date(quote.observed),box);
    sourceText(box,quote.source);
    if (quote.kind === 'retail') {
      element('p',usd.format(quote.amount) + ' per item · ' + paymentLabels[quote.payment],box);
      premium(box,item,quote.amount,'Retail premium');
      if (!past && quote.payment === payment && quote.observed === today()) {
        affordability(box,item,quote.amount,quote.fees,quote.limit);
      } else if (!past) element('p','Budget comparison requires today’s quote on the selected payment basis.',box);
    }
    if (['buyback','sale'].includes(quote.kind)) {
      element('p',usd.format(quote.amount) + ' net for ' + quote.limit + ' item(s)',box);
      if (quote.kind === 'buyback') {
        const firm = quote.firm && quote.expires && quote.expires >= today();
        element('p',firm ? 'Marked executable in the entered written terms through ' + date(quote.expires) +
          '. Verify directly with the dealer before acting.' : 'Firm, currently executable terms unconfirmed.',box);
      }
      if (past && quote.limit === number(line,'quantity')) {
        difference(box,'Net resale evidence minus amount paid for this line',quote.amount,number(line,'paid'));
      }
    }
    const remove = element('button','Remove this record',box,'button secondary');
    remove.type = 'button';
    remove.addEventListener('click',() => {
      state.quotes.splice(state.quotes.indexOf(quote),1);
      renderDealers();
      $('quote-form').elements.dealer.focus();
    });
  }

  const quoteForm = $('quote-form');
  function showQuoteFields() {
    const fields = quoteForm.elements;
    const kind = fields.kind.value;
    const price = ['retail','buyback','sale'].includes(kind);
    for (const section of quoteForm.querySelectorAll('[data-quote]')) {
      const visible = section.dataset.quote === 'price' ? price : section.dataset.quote === kind;
      section.hidden = !visible;
      section.querySelector('input,select').disabled = !visible;
    }
    fields.amount.required = price;
    fields.limit.required = ['buyback','sale'].includes(kind);
    fields.observed.max = today();
  }
  quoteForm.elements.kind.addEventListener('change',showQuoteFields);
  quoteForm.addEventListener('submit',event => {
    event.preventDefault();
    const line = activeLine();
    const item = product(line);
    const fields = quoteForm.elements;
    const message = $('quote-status');
    if (!item.description) { message.textContent = 'Identify the product before recording a quote.'; return; }
    const state = stateFor(line,item);
    const dealer = fields.dealer.value.trim(), source = fields.source.value.trim();
    if (!dealerKey(dealer) || !source) { message.textContent = 'Enter a dealer name and source reference.'; return; }
    const kind = fields.kind.value;
    const existing = state.quotes.findIndex(q => dealerKey(q.dealer) === dealerKey(dealer) && q.kind === kind &&
      (kind !== 'retail' || q.payment === fields.payment.value));
    if (existing === -1 && state.quotes.length >= 25) { message.textContent = 'Remove a record to add another.'; return; }
    const quote = {dealer,source,kind,observed:fields.observed.value,payment:fields.payment.value,
      amount:validNumber(fields.amount),fees:validNumber(fields.fees),limit:validNumber(fields.limit),
      expires:fields.expires.value,firm:fields.firm.checked};
    if (existing === -1) state.quotes.push(quote);
    else state.quotes[existing] = quote;
    quoteForm.reset();
    showQuoteFields();
    message.textContent = 'Evidence recorded for ' + item.description + '.';
    renderDealers();
  });
  root.addEventListener('change',event => {
    const line = event.target.closest('.pc-line');
    if (line && event.target.matches('[data-field="metal"]')) {
      populateProducts(line);
      populateAlternative(line);
      field(line,'description').value='';
      field(line,'weight').value='';
    }
    if(line && event.target.matches('[data-field="catalog"]')) {
      const item=catalog[value(line,'catalog')];
      if(item){field(line,'description').value=item.name;field(line,'weight').value=String(item.weight);}
      else {field(line,'description').value='';field(line,'weight').value='';}
    }
    if(line && event.target.matches('[data-field="altCatalog"]')){
      chooseAlternative(line);
      sync();
    }
    if (line && event.target.matches('[data-field="catalog"],[data-field="metal"]')) {
      if (!field(line,'catalog').value && field(line,'description').readOnly) {
        field(line,'description').value = '';
        field(line,'weight').value = '';
      }
      sync();
    } else if (event.target.matches('input[name="pc-mode"],input[name="pc-timing"],#pc-payment,[data-field="altKind"],[data-field="form"]')) sync();
    else if (event.target === $('lookup-line')) {
      quoteForm.reset();
      showQuoteFields();
      $('quote-status').textContent = '';
      renderDealers();
    }
  });
  root.addEventListener('input',event => {
    const line = event.target.closest('.pc-line');
    if (line && event.target.matches('[data-field="historical"],[data-field="historicalSource"]')) {
      line.dataset.reference = value(line,'metal') + ':' + value(line,'date');
      delete line.dataset.historyProvider;
    }
    if (event.target.closest('#pc-quoted-price')) {
      if (event.target.id === 'pc-quoted-unit') $('quoted-price').dataset.product = purchaseKey(product(lines()[0]));
      renderReference();
      return;
    }
    if (event.target.matches('input[data-field],#pc-budget,#pc-planned-quantity')) sync();
  });
  for (const path of root.querySelectorAll('[data-pc-path]')) {
    path.addEventListener('click',() => {
      const timing = path.dataset.pcPath;
      legacy.hidden = true;
      comparison.hidden = true;
      root.querySelector('input[name="pc-mode"][value="' + (timing === 'budget' ? 'simple' : 'detailed') + '"]').checked = true;
      root.querySelector('input[name="pc-timing"][value="' + timing + '"]').checked = true;
      sync();
      $('workspace').tabIndex = -1;
      $('workspace').focus();
    });
  }
  $('download-check').addEventListener('click',() => {
    renderReference();renderDealers();
    const parts = ['BQLibrary Gold & Silver Price Check',new Date().toISOString(),'Educational calculation. Prices and fees can change.'];
    for (const id of ['spot-source','summary','search-status','coverage','dealer-results']) {
      const section = $(id);
      if (!section.innerText.trim()) continue;
      parts.push(section.innerText.trim());
      for (const linkNode of section.querySelectorAll('a[href]')) parts.push(linkNode.textContent + ': ' + linkNode.href);
    }
    const url = URL.createObjectURL(new Blob([parts.join('\n\n') + '\n'],{type:'text/plain;charset=utf-8'}));
    const download = element('a',null,document.body);
    Object.assign(download,{href:url,download:'BQLibrary-gold-price-check.txt'});
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  });
  $('search').addEventListener('click',getDealers);
  $('add-line').addEventListener('click',() => {
    const line = addLine();
    sync();
    field(line,'metal').focus();
  });
  document.addEventListener('bql-metal-prices',event => {
    feeds = event.detail;
    sync();
  });
  function expireDealerView() {
    if (renderedFreshness !== freshnessSignature()) renderDealers();
  }
  setInterval(expireDealerView,30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)expireDealerView();});
  addLine();
  labelFields(root);
  showQuoteFields();
  sync();
  root.addEventListener('change',event=>{
    if(event.target.matches('input[name="pc-mode"],input[name="pc-timing"]')){
      legacy.hidden = true;
      comparison.hidden = true;
    }
  });
  openLinkedTool(location.hash);
})();
