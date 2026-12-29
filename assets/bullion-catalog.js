(() => {
  'use strict';
  const random = 'random year, ungraded bullion';
  const catalog = {
    'american-gold-eagle-1oz': {metal:'gold', weight:1, variant:random, name:'1 oz American Gold Eagle', maker:'U.S. Mint', form:'coin', urls:[
      'online.kitco.com/buy/3000/1-oz-Gold-American-Eagle-Coin-9167-3000',
      'apmex.com/product/251580/1-oz-american-gold-eagle-coin-bu-random-year',
      'sdbullion.com/1-oz-american-gold-eagle-coin-random-year-bu',
      'apmex.com/product/1/1-oz-american-gold-eagle-coin-bu-random-year',
      'mintbuilder.com/gold-coins/1-oz-american-gold-eagle-random-date',
      'safehavenmetal.com/product/1-oz-gold-eagle-bu-year-varies',
      'monumentmetals.com/random-date-1oz-gold-eagle.html',
      'bullionstandard.com/metal/1-oz-gold-eagle-bu-year-varies-p',
      'apmex.com/product/1/1-oz-gold-american-eagle-coin-random-year'
    ]},
    'american-silver-eagle-1oz': {metal:'silver', weight:1, variant:random, name:'1 oz American Silver Eagle', maker:'U.S. Mint', form:'coin', urls:[
      'apmex.com/product/251589/1-oz-american-silver-eagle-coin-bu-random-year',
      'sdbullion.com/1-oz-american-silver-eagle-coins-random-year',
      'monumentmetals.com/1-oz-american-silver-eagle-bu-dates-our-choice.html',
      'bullionstandard.com/metal/silver-american-eagle-bu-year-varies-p',
      'safehavenmetal.com/product/silver-american-eagle-bu-year-varies',
      'mintbuilder.com/silver-coins/1-oz-american-silver-eagle-coin-random-year',
      'apmex.com/product/23331/1-oz-american-silver-eagle-coin-bu-random-year'
    ]},
    'silver-bar-10oz-rcm': {metal:'silver',weight:10,variant:'standard bullion bar',name:'10 oz Royal Canadian Mint Silver Bar',maker:'Royal Canadian Mint',form:'bar',urls:[
      'monumentmetals.com/royal-canadian-mint-rcm-10-oz-silver-bar.html',
      'sdbullion.com/10-oz-rcm-silver-bar-9999-fine'
    ]},
    'gold-bar-pamp-fortuna-1oz': {metal:'gold',weight:1,variant:'Veriscan in assay card',name:'1 oz PAMP Suisse Lady Fortuna Gold Bar',maker:'PAMP Suisse',form:'bar',urls:[
      'apmex.com/product/82236/1-oz-gold-bar-pamp-lady-fortuna-veriscan-in-assay'
    ]},
    'silver-maple-leaf-1oz-2026': {metal:'silver',weight:1,variant:'uncirculated bullion',name:'2026 1 oz Canadian Silver Maple Leaf',maker:'Royal Canadian Mint',form:'coin',urls:[
      'sdbullion.com/2026-1-oz-canadian-maple-leaf-silver-coin',
      'summitmetals.com/products/2026-1-oz-canadian-silver-maple-leaf-bu',
      'goldeneaglecoin.com/item/2026-silver-maple-leaf-1-oz-uncirculated'
    ]},
    "gold-eagle-half": {"metal": "gold", "weight": 0.5, "variant": "standard ungraded bullion", "name": "1/2 oz American Gold Eagle", "maker": "U.S. Mint", "form": "coin", "urls": []},
    "gold-eagle-quarter": {"metal": "gold", "weight": 0.25, "variant": "standard ungraded bullion", "name": "1/4 oz American Gold Eagle", "maker": "U.S. Mint", "form": "coin", "urls": []},
    "gold-eagle-tenth": {"metal": "gold", "weight": 0.1, "variant": "standard ungraded bullion", "name": "1/10 oz American Gold Eagle", "maker": "U.S. Mint", "form": "coin", "urls": []},
    "gold-buffalo": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz American Gold Buffalo", "maker": "U.S. Mint", "form": "coin", "urls": []},
    "gold-maple": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Canadian Gold Maple Leaf", "maker": "Royal Canadian Mint", "form": "coin", "urls": []},
    "gold-maple-half": {"metal": "gold", "weight": 0.5, "variant": "standard ungraded bullion", "name": "1/2 oz Canadian Gold Maple Leaf", "maker": "Royal Canadian Mint", "form": "coin", "urls": []},
    "gold-maple-quarter": {"metal": "gold", "weight": 0.25, "variant": "standard ungraded bullion", "name": "1/4 oz Canadian Gold Maple Leaf", "maker": "Royal Canadian Mint", "form": "coin", "urls": []},
    "gold-krugerrand": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz South African Gold Krugerrand", "maker": "South African Mint", "form": "coin", "urls": []},
    "gold-krugerrand-half": {"metal": "gold", "weight": 0.5, "variant": "standard ungraded bullion", "name": "1/2 oz South African Gold Krugerrand", "maker": "South African Mint", "form": "coin", "urls": []},
    "gold-philharmonic": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Austrian Gold Philharmonic", "maker": "Austrian Mint", "form": "coin", "urls": []},
    "gold-britannia": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz British Gold Britannia", "maker": "Royal Mint", "form": "coin", "urls": []},
    "gold-kangaroo": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Australian Gold Kangaroo", "maker": "Perth Mint", "form": "coin", "urls": []},
    "gold-panda": {"metal": "gold", "weight": 0.964522, "variant": "standard ungraded bullion", "name": "30 g Chinese Gold Panda (2016 onward)", "maker": "China Gold Coin", "form": "coin", "urls": []},
    "gold-libertad": {"metal": "gold", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Mexican Gold Libertad", "maker": "Mexican Mint", "form": "coin", "urls": []},
    "gold-bar-10g": {"metal": "gold", "weight": 0.321475, "variant": "standard bullion", "name": "10 g gold bar (.9999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "gold-bar-5g": {"metal": "gold", "weight": 0.160738, "variant": "standard bullion", "name": "5 g gold bar (.9999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "gold-bar-1g": {"metal": "gold", "weight": 0.032148, "variant": "standard bullion", "name": "1 g gold bar (.9999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "gold-bar-100g": {"metal": "gold", "weight": 3.214753, "variant": "standard bullion", "name": "100 g gold bar (.9999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "silver-maple": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Canadian Silver Maple Leaf", "maker": "Royal Canadian Mint", "form": "coin", "urls": []},
    "silver-britannia": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz British Silver Britannia", "maker": "Royal Mint", "form": "coin", "urls": []},
    "silver-philharmonic": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Austrian Silver Philharmonic", "maker": "Austrian Mint", "form": "coin", "urls": []},
    "silver-kangaroo": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Australian Silver Kangaroo", "maker": "Perth Mint", "form": "coin", "urls": []},
    "silver-krugerrand": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz South African Silver Krugerrand", "maker": "South African Mint", "form": "coin", "urls": []},
    "silver-libertad": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Mexican Silver Libertad", "maker": "Mexican Mint", "form": "coin", "urls": []},
    "silver-kookaburra": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Australian Silver Kookaburra", "maker": "Perth Mint", "form": "coin", "urls": []},
    "silver-koala": {"metal": "silver", "weight": 1, "variant": "standard ungraded bullion", "name": "1 oz Australian Silver Koala", "maker": "Perth Mint", "form": "coin", "urls": []},
    "silver-panda": {"metal": "silver", "weight": 0.964522, "variant": "standard ungraded bullion", "name": "30 g Chinese Silver Panda (2016 onward)", "maker": "China Gold Coin", "form": "coin", "urls": []},
    "silver-round": {"metal": "silver", "weight": 1, "variant": "standard bullion", "name": "1 oz generic silver round", "maker": "", "form": "round", "urls": []},
    "silver-bar-1oz": {"metal": "silver", "weight": 1, "variant": "standard bullion", "name": "1 oz silver bar", "maker": "", "form": "bar", "urls": []},
    "silver-bar-5oz": {"metal": "silver", "weight": 5, "variant": "standard bullion", "name": "5 oz silver bar", "maker": "", "form": "bar", "urls": []},
    "silver-bar-100oz": {"metal": "silver", "weight": 100, "variant": "standard bullion", "name": "100 oz silver bar", "maker": "", "form": "bar", "urls": []},
    "silver-bar-kilo": {"metal": "silver", "weight": 32.118596, "variant": "standard bullion", "name": "1 kg silver bar (.999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "silver-bar-100g": {"metal": "silver", "weight": 3.21186, "variant": "standard bullion", "name": "100 g silver bar (.999, gross mass)", "maker": "", "form": "bar", "urls": []},
    "silver-round-half": {"metal": "silver", "weight": 0.5, "variant": "standard bullion", "name": "1/2 oz silver round", "maker": "", "form": "round", "urls": []},
    "silver-round-2oz": {"metal": "silver", "weight": 2, "variant": "standard bullion", "name": "2 oz silver round", "maker": "", "form": "round", "urls": []}
  };

  // Exact approved URLs are distinct from product-search leads; live prices are never inferred.
  const dealers = [['APMEX','apmex.com'],['SD Bullion','sdbullion.com'],['JM Bullion','jmbullion.com']];
  function populate(select,metal) {
    const previous=select.value;
    select.length=1;
    const ids=Object.keys(catalog).filter(id=>catalog[id].metal===metal);
    ids.sort((a,b)=>Number(catalog[a].form!=='coin')-Number(catalog[b].form!=='coin'));
    for(const id of ids) {const item=catalog[id]; select.add(new Option(item.name,id));}
    select.value=ids.includes(previous)?previous:'';
  }
  function leads(target,item,customTerms='') {
    target.replaceChildren();
    if (!item && !customTerms) {target.hidden=true;return;}
    target.hidden=false;
    const heading=document.createElement('strong');heading.textContent='Check dealer websites directly';target.append(heading);
    const note=document.createElement('p');note.className='fine';note.textContent='These are product leads, not verified live prices or stock. Confirm exact product, quantity, payment and fees; then enter the quote manually.';target.append(note);
    const list=document.createElement('ul');target.append(list);
    const add=(url,label)=>{const li=document.createElement('li');const a=document.createElement('a');Object.assign(a,{href:url,target:'_blank',rel:'noopener noreferrer',textContent:label});li.append(a);list.append(li);};
    const names={'apmex.com':'APMEX','sdbullion.com':'SD Bullion','online.kitco.com':'Kitco','monumentmetals.com':'Monument Metals','mintbuilder.com':'MintBuilder','bullionstandard.com':'Bullion Standard','safehavenmetal.com':'Safe Haven Metal','summitmetals.com':'Summit Metals','goldeneaglecoin.com':'Golden Eagle Coins'};
    // At most one direct link per dealer; prefer recently confirmed product URLs.
    const seen=new Set();
    for(const path of item?.urls||[]) {
      if(seen.size>=3)break;
      const host=path.split('/')[0];
      if(seen.has(host))continue;seen.add(host);
      add('https://'+path,(names[host]||host)+' — product page');
    }
    const terms=item?.name||customTerms;
    for(const [name,host] of dealers) {
      if(seen.has(host))continue;
      add('https://www.google.com/search?q='+encodeURIComponent('site:'+host+' '+terms+' bullion'),name+' — search for product');
    }
  }
  window.BQLBullionCatalog=Object.freeze({items:Object.freeze(catalog),populate,leads});
})();
