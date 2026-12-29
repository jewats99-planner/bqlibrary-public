/* BQLibrary shared educational bullion catalog. No dealer prices are embedded here. */
(function(){
'use strict';
const catalog=[
  {
    "id": "bql-gold-1",
    "metal": "gold",
    "name": "American Gold Eagle — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-2",
    "metal": "gold",
    "name": "American Gold Eagle — 1/2 oz",
    "weight": 0.5,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-3",
    "metal": "gold",
    "name": "American Gold Eagle — 1/4 oz",
    "weight": 0.25,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-4",
    "metal": "gold",
    "name": "American Gold Eagle — 1/10 oz",
    "weight": 0.1,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-5",
    "metal": "gold",
    "name": "American Gold Buffalo — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-6",
    "metal": "gold",
    "name": "Canadian Gold Maple Leaf — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Royal Canadian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-7",
    "metal": "gold",
    "name": "Canadian Gold Maple Leaf — 1/2 oz",
    "weight": 0.5,
    "form": "coin",
    "maker": "Royal Canadian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-8",
    "metal": "gold",
    "name": "Canadian Gold Maple Leaf — 1/4 oz",
    "weight": 0.25,
    "form": "coin",
    "maker": "Royal Canadian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-9",
    "metal": "gold",
    "name": "South African Gold Krugerrand — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "South African Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-10",
    "metal": "gold",
    "name": "South African Gold Krugerrand — 1/2 oz",
    "weight": 0.5,
    "form": "coin",
    "maker": "South African Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-11",
    "metal": "gold",
    "name": "Austrian Gold Philharmonic — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Austrian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-12",
    "metal": "gold",
    "name": "British Gold Britannia — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Royal Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-13",
    "metal": "gold",
    "name": "Australian Gold Kangaroo — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Perth Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-14",
    "metal": "gold",
    "name": "Chinese Gold Panda — 30 g",
    "weight": 0.9645224,
    "form": "coin",
    "maker": "China Gold Coin",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-15",
    "metal": "gold",
    "name": "Mexican Gold Libertad — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Mexican Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-16",
    "metal": "gold",
    "name": "Generic Gold Bar — 1 oz",
    "weight": 1,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-17",
    "metal": "gold",
    "name": "Generic Gold Bar — 10 g",
    "weight": 0.32150747,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-18",
    "metal": "gold",
    "name": "Generic Gold Bar — 5 g",
    "weight": 0.16075373,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-19",
    "metal": "gold",
    "name": "Generic Gold Bar — 1 g",
    "weight": 0.03215075,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-gold-20",
    "metal": "gold",
    "name": "Generic Gold Bar — 100 g",
    "weight": 3.21507466,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-1",
    "metal": "silver",
    "name": "American Silver Eagle — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "U.S. Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-2",
    "metal": "silver",
    "name": "Canadian Silver Maple Leaf — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Royal Canadian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-3",
    "metal": "silver",
    "name": "British Silver Britannia — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Royal Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-4",
    "metal": "silver",
    "name": "Austrian Silver Philharmonic — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Austrian Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-5",
    "metal": "silver",
    "name": "Australian Silver Kangaroo — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Perth Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-6",
    "metal": "silver",
    "name": "South African Silver Krugerrand — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "South African Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-7",
    "metal": "silver",
    "name": "Mexican Silver Libertad — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Mexican Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-8",
    "metal": "silver",
    "name": "Australian Silver Kookaburra — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Perth Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-9",
    "metal": "silver",
    "name": "Australian Silver Koala — 1 oz",
    "weight": 1,
    "form": "coin",
    "maker": "Perth Mint",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-10",
    "metal": "silver",
    "name": "Chinese Silver Panda — 30 g",
    "weight": 0.9645224,
    "form": "coin",
    "maker": "China Gold Coin",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-11",
    "metal": "silver",
    "name": "Buffalo Silver Round — 1 oz",
    "weight": 1,
    "form": "round",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-12",
    "metal": "silver",
    "name": "Generic Silver Round — 1 oz",
    "weight": 1,
    "form": "round",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-13",
    "metal": "silver",
    "name": "Generic Silver Bar — 1 oz",
    "weight": 1,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-14",
    "metal": "silver",
    "name": "Generic Silver Bar — 5 oz",
    "weight": 5,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-15",
    "metal": "silver",
    "name": "Generic Silver Bar — 10 oz",
    "weight": 10,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-16",
    "metal": "silver",
    "name": "Generic Silver Bar — 100 oz",
    "weight": 100,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-17",
    "metal": "silver",
    "name": "Generic Silver Bar — 1 kilo",
    "weight": 32.15074657,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-18",
    "metal": "silver",
    "name": "Generic Silver Bar — 100 g",
    "weight": 3.21507466,
    "form": "bar",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-19",
    "metal": "silver",
    "name": "Generic Silver Round — 1/2 oz",
    "weight": 0.5,
    "form": "round",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  },
  {
    "id": "bql-silver-20",
    "metal": "silver",
    "name": "Generic Silver Round — 2 oz",
    "weight": 2,
    "form": "round",
    "maker": "",
    "variant": "Standard bullion; confirm year, mint and condition"
  }
];
window.BQLBullionCatalog=Object.freeze(catalog.map(item=>Object.freeze(item)));
function fill(select,metal,placeholder){
  if(!select)return;
  const was=select.value;
  select.replaceChildren(new Option(placeholder,''));
  for(const item of catalog.filter(item=>item.metal===metal))select.add(new Option(item.name,item.id));
  if([...select.options].some(o=>o.value===was))select.value=was;
}
function setWeight(select,weight){
  const item=catalog.find(i=>i.id===select.value);
  if(item&&weight)weight.value=String(item.weight);
}
function attachLegacy(){
  const metal=document.getElementById('metal');
  const picker=document.getElementById('bql-legacy-catalog');
  if(!metal||!picker)return;
  const update=()=>fill(picker,metal.value,'Other / Custom Product');
  metal.addEventListener('change',update);
  picker.addEventListener('change',()=>{
    const item=catalog.find(i=>i.id===picker.value);
    if(!item)return;
    const targets={productName:item.name,productMaker:item.maker,productType:item.form};
    for(const [id,value] of Object.entries(targets)){
      const input=document.getElementById(id);
      if(input){input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));}
    }
    const oz=document.getElementById('ounces');
    const other=document.getElementById('otherOunces');
    if(oz){const match=[...oz.options].find(o=>o.value===String(item.weight));oz.value=match?match.value:'other';}
    if(other)other.value=String(item.weight);
    if(oz)oz.dispatchEvent(new Event('change',{bubbles:true}));
  });
  update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attachLegacy,{once:true});
else attachLegacy();
})();
