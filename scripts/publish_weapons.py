"""Publish reviewed, released weapons without changing existing save IDs.
Discovery is not release evidence. Entries must be explicitly approved with official source links.
"""
import json, re
from datetime import date, datetime, timezone
from sync_patches import ROOT, write_json, write_js
from sync_content import CLASSES
MANIFEST=ROOT/'data/approved-weapons.json'
def official(url):
    return isinstance(url,str) and url.startswith('https://www.callofduty.com/')
def valid_text(x):
    return isinstance(x,str) and 0<len(x.strip())<=500
def merge(roster,catalog,approvals,today):
    ids={w['id'] for w in roster}
    specs=catalog['specs']
    result=[]
    pending=[]
    names={' '.join(w['name'].casefold().split()) for w in roster}
    for entry in approvals:
        if not isinstance(entry,dict) or entry.get('approved') is not True: continue
        w=entry['weapon']; spec=entry['gunsmith']; wid=w['id']
        if wid in ids: continue
        if date.fromisoformat(entry['releasedOn'])>today: continue
        if not official(entry.get('releaseSource')) or not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',wid): raise ValueError('Invalid release evidence or weapon ID')
        if w['category'] not in set(CLASSES.values()) or not valid_text(w['name']) or not valid_text(w['season']) or w['season']=='Launch': raise ValueError('Invalid weapon metadata')
        name_key=' '.join(w['name'].casefold().split())
        if name_key in names: raise ValueError('Duplicate weapon name')
        maximum=w['maxLevel']
        if type(maximum) is not int or not 1<=maximum<=999: raise ValueError('Invalid weapon level')
        def level(v): return v is None or type(v) is int and 1<=v<=maximum
        if len(w['military'])!=8 or not all(level(v) for v in w['military']) or len(w['specials'])!=3: raise ValueError('Invalid camo slots')
        for special in w['specials']:
            if not valid_text(special['name']) or not valid_text(special['id']) or not level(special['level']) or special['confidence'] not in ('official','community','not-published') or not all(special[k] is None or valid_text(special[k]) for k in ('mp','warzone','dmz')): raise ValueError('Invalid special challenge')
        if len({s['id'] for s in w['specials']})!=3: raise ValueError('Duplicate special challenge')
        if not isinstance(w.get('sourceUrls'),list) or not any(official(x) for x in w['sourceUrls']): raise ValueError('Missing official weapon source')
        if not isinstance(spec['types'],list) or not all(valid_text(x) for x in spec['types']) or len(set(spec['types']))!=len(spec['types']) or not set(spec['blocked']).issubset(spec['types']): raise ValueError('Invalid Gunsmith slots')
        if w['category'] in ('Melee','Launchers') and (spec['types'] or spec['apex']): raise ValueError('Unsupported Gunsmith')
        if bool(spec['apex'])!=bool(spec['apexOptions']) or any(not official(x.get('source')) or not set(x['blocked']).issubset(spec['types']) for x in spec['apexOptions']): raise ValueError('Invalid Apex')
        if spec['apexOptions'] and spec['apexOptions'][0]['name']!=spec['apex']: raise ValueError('Apex mismatch')
        if wid in specs: raise ValueError('Conflicting spec ID')
        pending.append((wid,w,spec));ids.add(wid);names.add(name_key);result.append(wid)
    for wid,w,spec in pending:
        roster.append(w);specs[wid]=spec
    return result
def main():
    roster=json.loads((ROOT/'data/weapons.json').read_text())
    catalog=json.loads((ROOT/'data/attachments.json').read_text())
    approvals=json.loads(MANIFEST.read_text())
    ids=merge(roster,catalog,approvals,datetime.now(timezone.utc).date())
    if ids:
        write_json(ROOT/'data/weapons.json',roster)
        write_js(ROOT/'data/weapons.js','MW4_WEAPONS',roster)
        write_json(ROOT/'data/attachments.json',catalog)
        write_js(ROOT/'data/attachments.js','MW4_ATTACHMENTS',catalog)
    print('Approved weapons published:',', '.join(ids) or 'none')
if __name__=='__main__': main()
