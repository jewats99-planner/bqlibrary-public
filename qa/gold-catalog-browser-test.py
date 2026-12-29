from playwright.sync_api import sync_playwright, expect
import datetime,time,json,os
now=datetime.datetime.now(datetime.timezone.utc).isoformat()
with sync_playwright() as p:
 browser=p.chromium.launch(args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':1000})
 errors=[]; requests=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r: requests.append(r.url))
 def external(route):
  u=route.request.url
  if 'api.gold-api.com/price/' in u:
   sym=u.split('/')[-1];route.fulfill(json={'symbol':sym,'currency':'USD','price':2000 if sym=='XAU' else 40,'updatedAt':now},headers={'access-control-allow-origin':'*'})
  elif 'bullionpricecheck.com/api/' in u:
   route.fulfill(json={'product':{'slug':'american-gold-eagle-1oz','metal':'gold','troy_oz':1},'source_url':'https://bullionpricecheck.com/','data_as_of':now,'freshness':{'prices_stale':False,'prices_asof':now},'dealers':[{'dealer':'Kitco','dealer_url':'https://online.kitco.com/buy/3000/1-oz-Gold-American-Eagle-Coin-9167-3000','stock_status':'in_stock','checked':now,'price_usd':2200,'card_price_usd':2300,'payment_basis':'check_or_wire'},{'dealer':'APMEX','dealer_url':'https://www.apmex.com/product/251580/1-oz-american-gold-eagle-coin-bu-random-year','stock_status':'in_stock','checked':now,'price_usd':2250,'payment_basis':'check_or_wire'},{'dealer':'Wrong','dealer_url':'https://www.apmex.com/product/999/silver','stock_status':'in_stock','checked':now,'price_usd':2100,'payment_basis':'check_or_wire'}],'dealers_unavailable':[]},headers={'access-control-allow-origin':'*'})
  elif 'localhost' not in u:route.abort()
  else:route.continue_()
 page.route('**/*',external)
 page.goto('http://localhost:8765/gold-ira/')
 expect(page.locator("#goldLive")).to_contain_text("2,000")
 assert page.locator('#calculator').is_hidden()
 page.locator('[data-pc-path=plan]').click()
 line=page.locator('.pc-line').first
 def f(k):return line.locator('[data-field='+k+']')
 for metal in ['gold','silver']:
  f('metal').select_option(metal)
  assert f('catalog').locator('option').count()==21,(metal,f('catalog').locator('option').count())
  assert f('altCatalog').locator('option').count()==21
  assert all(page.evaluate("(metal)=>Array.from(document.querySelectorAll('.pc-line:first-child [data-field=catalog] option')).slice(1).every(o=>BQLBullionCatalog.items[o.value].metal===metal)",metal) for _ in [0])
  for sku in f('catalog').locator('option').evaluate_all("els=>els.slice(1).map(x=>x.value)"):
   f('catalog').select_option(sku)
   assert float(f('weight').input_value())==page.evaluate('id=>BQLBullionCatalog.items[id].weight',sku),sku
  print('PASS',metal,'20 preset options and weights')
 f('metal').select_option('gold');f('catalog').select_option('american-gold-eagle-1oz')
 assert f('weight').input_value()=='1'
 assert page.locator('#pc-search').is_enabled()
 assert page.locator('#pc-dealer-leads').get_by_text('APMEX — product page').count()==1
 page.locator('#pc-search').click()
 page.wait_for_selector('#pc-dealer-results h3:text("Kitco")')
 assert page.locator('#pc-dealer-results').get_by_text('APMEX',exact=True).count()==1
 assert page.locator('#pc-dealer-results').get_by_text('Wrong',exact=True).count()==0
 assert '2,000.00' in page.locator('#pc-dealer-results').inner_text()
 f('weight').fill('0.5');assert page.locator('#pc-search').is_disabled();assert page.locator('#pc-dealer-results').locator('h3').count()==0
 f('catalog').select_option('gold-eagle-half');assert f('weight').input_value()=='0.5';assert page.locator('#pc-search').is_disabled()
 print('PASS exact URL/fresh quote matching and override isolation')
 line.locator('[data-alternative] > summary').click()
 f('altCatalog').select_option('gold-bar-10g');assert f('altWeight').input_value()=='0.321475' or abs(float(f('altWeight').input_value())-10*.9999/31.1034768)<.000001
 f('altUnit').fill('800'); f('altFees').fill('0');f('altKind').select_option('assumed');page.locator('#pc-budget').fill('4000')
 assert '5 whole item(s)' in page.locator('#pc-summary').inner_text()
 f('altCatalog').select_option('gold-eagle-quarter');assert f('altUnit').input_value()=='';assert f('altWeight').input_value()=='0.25'
 f('metal').select_option('silver');assert f('altCatalog').input_value()=='' and f('altWeight').input_value()==''
 f('altCatalog').select_option('silver-bar-100oz');assert f('altWeight').input_value()=='100'
 print('PASS alternative selection, recalculation and metal isolation')
 # past workflows, historical manual reference
 page.locator('[data-pc-path=past]').click();f('catalog').select_option('american-silver-eagle-1oz');f('quantity').fill('2');f('paid').fill('100');f('date').fill('2024-01-02');f('historical').fill('25');f('historicalSource').fill('Example dated reference')
 assert '$50.00' in page.locator('#pc-summary').inner_text()
 page.locator('#pc-add-line').click();assert page.locator('.pc-line').count()==2
 print('PASS past invoice reference and multiple lines')
 page.locator('[data-pc-path=budget]').click();f('catalog').select_option('american-silver-eagle-1oz');page.locator('#pc-budget').fill('1000')
 assert '25 fine troy ounces' in page.locator('#pc-summary').inner_text()
 print('PASS budget path')
 page.locator('a[href="#calculator"]').first.click()
 assert page.locator('#calculator').is_visible()
 for metal in ['gold','silver']:
  page.locator('#metal').select_option(metal)
  assert page.locator('#legacyCatalog option').count()==21
  for sku in page.locator('#legacyCatalog option').evaluate_all("els=>els.slice(1).map(x=>x.value)"):
   page.locator('#legacyCatalog').select_option(sku)
   val=page.locator('#ounces').input_value()
   w=float(page.locator('#otherOunces').input_value()) if val=='other' else float(val)
   assert w==page.evaluate('id=>BQLBullionCatalog.items[id].weight',sku),sku
 page.locator('#legacyCatalog').select_option('silver-bar-100oz'); page.locator('#price').fill('4500')
 assert '$4,000.00' in page.locator('#meltValue').inner_text()
 page.locator('#showExample').click()
 assert page.locator('#totalPrice').inner_text()=='$4,800.00'
 assert page.locator('#meltValue').inner_text()=='$2,000.00'
 assert page.locator('#premiumValue').inner_text()=='$2,800.00'
 print('PASS original Good Price Check all 40 presets and fictional arithmetic')
 # failed lookup fallback in fresh session / unique sku
 page.locator('[data-pc-path=plan]').click();f('metal').select_option('gold');f('catalog').select_option('american-gold-eagle-1oz')
 page.unroute('**/*',external)
 page.route('**/api/v1/prices/**',lambda r:r.fulfill(status=503,headers={'access-control-allow-origin':'*'}))
 page.locator('#pc-search').click();expect(page.locator("#pc-search-status")).to_contain_text("could not be verified", timeout=12000)
 assert page.locator('#pc-dealer-leads a').count()>=3
 print('PASS failing provider retains dealer links')
 info=page.locator('#pc-provider-note .pc-info > summary');info.click();expect(page.locator('#pc-provider-note .pc-info')).to_have_attribute('open','');page.keyboard.press('Escape');expect(page.locator('#pc-provider-note .pc-info')).not_to_have_attribute('open','');print('PASS info disclosure keyboard Escape')
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.wait_for_timeout(50)
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,page.evaluate('document.documentElement.scrollWidth'))
  page.locator('a[href="#calculator"]').first.click()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),('legacy',width,page.evaluate('document.documentElement.scrollWidth'))
  print('PASS layout',width)
 assert not errors,errors
 assert all('4000' not in url and '4500' not in url for url in requests if 'localhost' not in url),requests
 print('PASS no script errors; financial entries not sent across network')
 browser.close()
