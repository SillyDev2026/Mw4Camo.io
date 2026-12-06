"""Official content discovery: retain known records, never invent playable weapons."""
import hashlib, json, re, sys
from datetime import datetime, timezone
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup
from sync_patches import ROOT, fetch_page, clean, write_json, write_js

OUT = ROOT/'data/content-intel.json'
GUIDE = 'https://www.callofduty.com/guides/modernwarfare4/weapons'
HUBS = ['https://www.callofduty.com/blog','https://www.callofduty.com/blog/warzone']
PIN = 'https://www.callofduty.com/blog/2026/12/call-of-duty-modern-warfare-4-warzone-season-1-reloaded-announcement'
TAGS = [["Weapons & balance","weapon|recoil|damage|flinch|gunsmith|attachment|shotgun|rifle|melee|sniper|smg|apex"],["Maps","\\bmaps?\\b|verdansk|hajin|rebirth|zodiac|point of interest"],["Seasons & events","season|event|roadmap|battle pass|reward|operator|bundle|free trial"],["Modes & playlists","mode|playlist|ranked|resurgence|battle royale|dmz|multiplayer|matchmaking"],["Settings & interface","settings?|options|controller|sensitivity|input|audio|graphics|display|interface|\\bui\\b|\\bux\\b|accessibility|hud"],["Gameplay & fixes","fix|bug|stability|crash|performance|movement|gameplay|perks?|equipment|killstreak|progression|camo|challenge"]]
CLASSES = {'assault-rifle':'Assault Rifles','smg':'Submachine Guns','shotgun':'Shotguns','lmg':'Light Machine Guns','marksman-rifle':'Marksman Rifles','sniper-rifle':'Sniper Rifles','pistol':'Pistols','launcher':'Launchers','knife':'Melee','melee':'Melee'}
def classify(value):
    return [label for label, pattern in TAGS if re.search(pattern,value,re.I)] or ['General']
def canonical(raw, base):
    u=urlparse(urljoin(base,raw))
    if u.scheme!='https' or u.hostname not in ('callofduty.com','www.callofduty.com'): return None
    path=re.sub(r'^/(?:[a-z]{2}/)?en/','/',u.path.lower()).rstrip('/')
    return 'https://www.callofduty.com'+path
def weapon_links(html):
    found={}
    for a in BeautifulSoup(html,'html.parser').find_all('a',href=True):
        url=canonical(a['href'],GUIDE)
        if not url: continue
        m=re.fullmatch(r'https://www\.callofduty\.com/guides/modernwarfare4/weapons/([a-z-]+)/([^/]+)/([a-z0-9-]+)',url)
        if not m or m[1] not in CLASSES: continue
        name=clean(a.get_text(' ',strip=True))
        name=re.sub(r'^(Assault Rifle|SMG|Shotgun|LMG|Marksman Rifle|Sniper Rifle|Pistol|Launcher|Knife|Melee)\s+(?:new\s+)?(?:s\d+\s+)?','',name,flags=re.I)
        if not name or len(name)>100: name=m[3].replace('-',' ').title()
        found[m[3]]={'id':m[3],'name':name,'category':CLASSES[m[1]],'season':m[2],'source':url}
    return found
def blog_links(html,base):
    result=set()
    for a in BeautifulSoup(html,'html.parser').find_all('a',href=True):
        url=canonical(a['href'],base)
        if url and re.fullmatch(r'https://www\.callofduty\.com/blog/20\d\d/\d{1,2}/[a-z0-9-]+',url) and re.search(r'modern-warfare-4|mw4|warzone',url):
            if not re.search(r'black-ops-[67]|bo[67]',url): result.add(url)
    return result
def identity(*parts): return hashlib.sha256('|'.join(parts).encode()).hexdigest()[:20]
def blog_records(html,url):
    soup=BeautifulSoup(html,'html.parser')
    for t in soup(['script','style','nav','header','footer']): t.decompose()
    title=clean(soup.h1.get_text(' ',strip=True)) if soup.h1 else ''
    if not title: raise ValueError('Missing article title')
    date=re.search(r'/blog/(20\d\d)/(\d{1,2})/',url)
    month=date[1]+'-'+date[2].zfill(2)
    rows=[]
    for h in soup.find_all(['h1','h2','h3','h4']):
        name=clean(h.get_text(' ',strip=True))
        if not name or len(name)>180: continue
        tags=classify(name)
        if tags==['General'] and h.name!='h1': continue
        rows.append({'id':identity(url,name),'date':month,'title':name,'game':'MW4 / Warzone','categories':tags,'source':url,'kind':'Announcement','detail':'Official announcement heading; check source for release timing and full details.'})
    if not rows: raise ValueError('No announcement headings')
    return rows[:100]
def patch_records(patches):
    rows=[]
    for p in patches:
        for s in p.get('sections',[]):
            title=clean(s.get('title'))
            if not title: continue
            combined=title+' '+' '.join(s.get('points',[]))
            rows.append({'id':identity(p['id'],title),'date':p['date'],'title':title,'game':p['game'],'categories':classify(combined),'source':p['source'],'kind':'Patch','detail':p['title'],'patchId':p['id']})
    return rows
def update(fetcher=fetch_page, dry_run=False):
    old=json.loads(OUT.read_text()) if OUT.exists() else {'entries':[],'weapons':[]}
    rows={x['id']:x for x in old.get('entries',[]) if x.get('kind')!='Patch'}
    rows.update((x['id'],x) for x in patch_records(json.loads((ROOT/'data/patches.json').read_text())))
    roster={w['id'] for w in json.loads((ROOT/'data/weapons.json').read_text())}
    weapons={w['id']:w for w in old.get('weapons',[])}
    sources=[]
    def check(url,parse):
        try:
            result=parse(fetcher(url))
            if not result: raise ValueError('No relevant records; publisher markup may have changed')
            sources.append({'url':url,'status':'ok'})
            return result
        except Exception as e:
            sources.append({'url':url,'status':'error','message':str(e)[:160]})
            print('WARNING',url,e,file=sys.stderr)
            return None
    found=check(GUIDE,weapon_links)
    if found: weapons.update(found)
    urls={PIN}
    for hub in HUBS:
        found=check(hub,lambda html:blog_links(html,hub))
        if found: urls.update(found)
    for url in [PIN]+sorted(urls-{PIN},reverse=True)[:3]:
        found=check(url,lambda html:blog_records(html,url))
        if found: rows.update((x['id'],x) for x in found)
    now=datetime.now(timezone.utc).replace(microsecond=0).isoformat()
    result={'schema':1,'checkedAt':now,'entries':sorted(rows.values(),key=lambda x:(x['date'],x['id']),reverse=True),'weapons':sorted([dict(w,tracked=w['id'] in roster) for w in weapons.values()],key=lambda x:x['name'].lower()),'sources':sources}
    if not dry_run:
        write_json(OUT,result)
        write_js(ROOT/'data/content-intel.js','MW4_CONTENT_INTEL',result)
    print('Content entries:',len(result['entries']),'untracked guide discoveries:',sum(not w['tracked'] for w in result['weapons']))
    return result
if __name__=='__main__': update()
