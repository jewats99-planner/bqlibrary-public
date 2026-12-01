(() => {
  const get = id => document.getElementById(id);
  const panel = get('coinResearch');
  const purchaseDate = get('researchPurchaseDate');
  const purchasePrice = get('researchPurchasePrice');
  const save = get('saveCoinResearch');
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
  let evidenceContext = null;
  let notes = [];

  const categories = [
    {
      id: 'metal', period: 'Then', title: 'Historical metal content value',
      missing: 'Historical metal content value unavailable',
      types: [['spot', 'Dated metal benchmark', 'Estimated metal value']],
    },
    {
      id: 'historical', period: 'Then', title: 'Historical exact product price',
      missing: 'Historical product price unavailable',
      types: [
        ['listing', 'Archived dealer asking price', 'Advertised'],
        ['sale', 'Completed auction sale', 'Documented sale'],
        ['transaction', 'Completed dealer sale', 'Documented sale'],
      ],
    },
    {
      id: 'retail', period: 'Now', title: 'Current dealer retail price',
      missing: 'Current dealer asking price unavailable',
      types: [['listing', 'Dealer retail asking price', 'Advertised']],
    },
    {
      id: 'resale', period: 'Now', title: 'Current resale evidence',
      missing: 'Documented resale evidence unavailable',
      types: [
        ['buyback', 'Written dealer buyback offer', 'Documented offer'],
        ['sale', 'Completed sale', 'Documented sale'],
      ],
    },
  ];

  purchaseDate.max = today;
  for (const item of categories) {
    const fragment = get('researchEvidence').content.cloneNode(true);
    fragment.querySelector('legend').textContent = item.title;
    item.fields = {};
    for (const field of fragment.querySelectorAll('[data-field]')) {
      const key = field.dataset.field;
      field.id = `research-${item.id}-${key}`;
      fragment.querySelector(`[data-label="${key}"]`).htmlFor = field.id;
      item.fields[key] = field;
    }
    fragment.querySelector('[data-label="price"]').textContent = item.id === 'metal'
      ? 'Historical metal benchmark ($ per fine troy ounce)' : 'Source price ($ per item)';
    fragment.querySelector('[data-label="date"]').textContent = item.id === 'metal'
      ? 'Benchmark date' : 'Price observation or transaction date';
    item.fields.date.max = today;
    if (item.types.length > 1) item.fields.type.add(new Option('Choose a price type', ''));
    for (const [key, label] of item.types) item.fields.type.add(new Option(label, key));
    item.value = fragment.querySelector('.research-value');
    item.comparison = fragment.querySelector('.research-comparison');
    item.source = fragment.querySelector('.research-source');
    get('research' + item.period).append(fragment);
  }

  function readProduct() {
    const fields = ['productName', 'productMaker', 'metal', 'productType', 'productYear', 'productCondition'];
    const [name, maker, metal, type, year, condition] = fields.map(id => get(id).value.trim());
    const weight = get('ounces').value;
    const ounces = Number(weight === 'other' ? get('otherOunces').value : weight);
    const validWeight = Number.isFinite(ounces) && ounces >= 0.0001 && ounces <= 32.151;
    const quantity = Number(get('qty').value);
    const identified = Boolean(name && maker && type && validWeight);
    const terms = [name, maker, metal, type, validWeight ? ounces + ' fine troy oz' : '', year, condition]
      .filter(Boolean).join(' ');
    return { metal, ounces, validWeight, quantity, identified, terms };
  }

  function dateValue(field) {
    return field.validity.valid && field.value <= today ? field.value : '';
  }

  function amount(field) {
    return field.validity.valid && field.value !== '' && field.valueAsNumber <= 1e14
      ? field.valueAsNumber : NaN;
  }

  function link(id, terms) {
    get(id + 'Row').hidden = !terms;
    if (!terms) {
      get(id).removeAttribute('href');
      return;
    }
    const url = new URL('https://www.google.com/search');
    url.searchParams.set('q', terms);
    get(id).href = url.href;
  }

  function updateSearches(product, date) {
    const exact = product.identified ? product.terms : '';
    const dated = exact && date ? exact + ' ' + date : '';
    link('researchSpotSearch', date && `${product.metal} historical spot price ${date} USD per troy ounce`);
    link('researchDealerSearch', dated && dated + ' historical dealer price archived listing');
    link('researchOlderAuction', dated && dated + ' auction archive completed sale realized price');
    link('researchRetailSearch', exact && exact + ' current dealer retail asking price');
    link('researchSaleSearch', exact && exact + ' recent completed auction sold realized price');
    link('researchOfferSearch', exact && exact + ' current dealer buyback written offer selling fees');
    get('researchSearchHint').textContent = exact
      ? (date ? 'Open a search to check the original listing, sale record or offer.' : 'Enter your purchase date to enable the historical searches.')
      : 'Enter the exact description, mint or maker, product type and fine-metal weight in Step 1 to search for the product.';
  }

  function compare(value, paid, quantity) {
    if (!Number.isFinite(paid) || !Number.isSafeInteger(quantity) || quantity < 1) return '';
    const comparison = value * quantity;
    if (!Number.isFinite(comparison) || comparison > 1e14) return '';
    const difference = Math.round(comparison * 100) - Math.round(paid * 100);
    const relation = difference === 0 ? 'same as what you paid'
      : `${dollars.format(Math.abs(difference) / 100)} ${difference > 0 ? 'above' : 'below'} what you paid`;
    return `For ${quantity} ${quantity === 1 ? 'item' : 'items'}: ${dollars.format(comparison)} (${relation}).`;
  }

  function evidence(item, product, date, paid, changed) {
    const { price, type, date: observed, source } = item.fields;
    const kind = item.types.find(([key]) => key === type.value);
    const observedDate = dateValue(observed);
    const reference = source.value.trim();
    const input = amount(price);
    const historical = item.period === 'Then';
    const metal = item.id === 'metal';
    const value = metal ? input * product.ounces : input;
    const valid = !changed && kind && reference && observedDate && Number.isFinite(value) && value <= 1e14
      && (!historical || date) && (metal ? product.validWeight && date === observedDate : product.identified);
    item.value.textContent = valid ? dollars.format(value) + ' per item' : item.missing;
    item.comparison.textContent = valid ? compare(value, paid, product.quantity) : '';
    if (valid) {
      const basis = metal ? ` Benchmark: ${dollars.format(input)} per fine troy ounce. Metal only. No collectible value included.` : '';
      item.source.textContent = `${kind[1]} · ${kind[2]} · ${observedDate} · Source: ${reference} (entered by you).${basis}`;
    } else if (price.value && !changed) {
      item.source.textContent = metal && date && observedDate && date !== observedDate
        ? 'The benchmark date must match the purchase date. Leave it blank if there is no quote for that date.'
        : 'Complete the product or weight details, source, price type and date to use this price.';
    } else {
      item.source.textContent = 'Unavailable';
    }
    const draft = !valid && (price.value || observed.value || reference)
      ? `Incomplete entry: ${price.value || 'no amount'} · ${kind?.[1] || 'type unspecified'} · ${observed.value || 'no date'} · ${reference || 'no source'}`
      : '';
    return [item.period + ' · ' + item.title, item.value.textContent,
      item.source.textContent, item.comparison.textContent, draft].filter(Boolean).join('\n');
  }

  function update() {
    const product = readProduct();
    const date = dateValue(purchaseDate);
    const paid = amount(purchasePrice);
    updateSearches(product, date);
    const context = { product: product.identified ? product.terms : '', date, quantity: product.quantity };
    const hasEntries = purchasePrice.value !== '' || categories.some(item =>
      ['price', 'date', 'source'].some(key => item.fields[key].value.trim() !== ''));
    if (!hasEntries) evidenceContext = null;
    else if (!evidenceContext) evidenceContext = context;
    const changed = Boolean(evidenceContext && (
      (evidenceContext.product && evidenceContext.product !== context.product) ||
      (evidenceContext.date && evidenceContext.date !== context.date) ||
      evidenceContext.quantity !== context.quantity
    ));
    if (evidenceContext && !changed) evidenceContext = context;
    get('researchChanged').hidden = !changed;
    const total = Number.isFinite(paid) && !changed ? `Actual purchase total: ${dollars.format(paid)}` : '';
    get('researchPurchaseSummary').textContent = total;
    notes = [
      'Exact Coin Value Research', product.identified ? product.terms : 'Product identification incomplete',
      date ? 'Purchase date: ' + date : 'Purchase date unavailable', total,
      ...categories.map(item => evidence(item, product, date, paid, changed)),
      'Prices and sources are entered by the user. Results are comparisons, not appraisals or realized losses.',
    ].filter(Boolean);
    save.disabled = !hasEntries || changed;
  }

  function clear() {
    purchaseDate.value = '';
    purchasePrice.value = '';
    for (const item of categories) {
      item.fields.type.selectedIndex = 0;
      for (const key of ['price', 'date', 'source']) item.fields[key].value = '';
    }
    update();
  }

  const form = get('premiumForm');
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(clear, 0));
  get('showExample').addEventListener('click', update);
  get('clearCoinResearch').addEventListener('click', clear);
  save.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([notes.join('\n\n')], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'coin-value-research.txt';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  update();
})();
