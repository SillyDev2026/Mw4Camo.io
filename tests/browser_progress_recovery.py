from playwright.sync_api import sync_playwright
from browser_v15_smoke import page_with_site
KEY='mw4camo-io-v1'
def run():
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page,errors=page_with_site(browser,390)
  page.evaluate("location.hash='#/weapon/han-86'")
  page.evaluate("""(key)=>{window.__originalSet=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k===key)throw Error('Quota exceeded');return window.__originalSet(k,v);};}""",KEY)
  page.locator('[data-action="camo"]').first.click()
  assert 'Storage' in page.locator('#toast').inner_text()
  assert not page.evaluate("(key)=>!!localStorage.getItem(key)",KEY)
  page.evaluate("localStorage.setItem=window.__originalSet")
  page.locator('[data-action="camo"]').first.click()
  assert page.evaluate("(key)=>Object.values(JSON.parse(localStorage.getItem(key)).completed).some(Boolean)",KEY)
  page.locator('.toast-undo').click()
  assert not page.evaluate("(key)=>Object.values(JSON.parse(localStorage.getItem(key)).completed).some(Boolean)",KEY)
  def click_camo(id):
   page.locator('[data-action="camo"][data-camo="'+id+'"]').click()
  def completed():
   return page.evaluate("(key)=>Object.keys(JSON.parse(localStorage.getItem(key)).completed).filter(k=>JSON.parse(localStorage.getItem(key)).completed[k]).sort()",KEY)
  click_camo('military-2')
  assert completed()==['han-86|military-1','han-86|military-2']
  click_camo('gold')
  assert len(completed())==12 and 'han-86|gold' in completed()
  assert all(k.startswith('han-86|') for k in completed())
  page.locator('.toast-undo').click()
  assert completed()==['han-86|military-1','han-86|military-2']
  click_camo('harmonic-break')
  assert len(completed())==14 and 'han-86|platinum' in completed()
  click_camo('harmonic-break')
  assert len(completed())==13 and 'han-86|gold' in completed()
  click_camo('pyroclast-terminus')
  assert len(completed())==15 and 'han-86|pyroclast' in completed()
  page.locator('.toast-undo').click()
  assert len(completed())==13
  page.evaluate("""(key)=>{window.__originalSet=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k===key)throw Error('Quota exceeded');return window.__originalSet(k,v);};}""",KEY)
  click_camo('harmonic-break')
  assert len(completed())==13
  assert page.locator('[data-action="camo"][data-camo="harmonic-break"]').get_attribute('aria-pressed')=='false'
  page.evaluate("localStorage.setItem=window.__originalSet")
  page.evaluate("location.hash='#/weapons'")
  page.evaluate("""(key)=>{window.__originalSet=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k===key)throw Error('Quota exceeded');return window.__originalSet(k,v);};}""",KEY)
  page.locator('[data-action="favorite"]').first.click()
  assert not page.evaluate("(key)=>JSON.parse(localStorage.getItem(key)).favorites.length",KEY)
  page.evaluate("localStorage.setItem=window.__originalSet")
  page.locator('[data-action="favorite"]').first.click()
  assert page.evaluate("(key)=>JSON.parse(localStorage.getItem(key)).favorites.length",KEY)==1
  page.evaluate("location.hash='#/planner'")
  assert page.locator('.mission-card').count()==37
  for wid in ('jak-12','zlr-talonhawk'):
   assert page.locator('.mission-card a[href="#/weapon/'+wid+'"]').count()==1
  page.locator('[data-action="mission-filter"][data-filter="Seasonal"]').click()
  assert page.locator('.mission-card').count()==4
  for wid in ('jak-12','zlr-talonhawk'):
   page.evaluate("(wid)=>location.hash='#/weapon/'+wid,wid)
   page.locator('[data-action="camo"]').first.wait_for()
   assert page.locator('[data-action="camo"]').count()==18
  page.evaluate("location.hash='#/assistant'")
  page.locator('#assistantWeapon').wait_for()
  for wid in ('jak-12','zlr-talonhawk'):
   assert page.locator('#assistantWeapon option[value="'+wid+'"]').count()==1
  page.evaluate("location.hash='#/intel'")
  page.locator('#contentSearch').wait_for()
  assert page.locator('#contentResults article').count()>0
  page.locator('[data-action="intel-category"][data-filter="Maps"]').click()
  page.locator('#contentSearch').fill('Ministry')
  assert page.locator('#contentResults').inner_text().find('Ministry')>=0
  page.locator('#contentSearch').fill('no match zz123')
  assert 'No matching updates' in page.locator('#contentResults').inner_text()
  assert page.evaluate("window.MW4ContentFeed.apply({schema:1,entries:[],weapons:[],sources:[],checkedAt:'invalid'})") is False
  assert not errors,errors
  print('PASS progress rollback, retry, undo and favorites')
  browser.close()
if __name__=='__main__':run()
