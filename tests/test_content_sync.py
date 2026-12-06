import json, sys, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import sync_content as s
class ContentTests(unittest.TestCase):
    def test_discovery(self):
        html='<a href="/guides/modernwarfare4/weapons/shotgun/s2/new-gun">Shotgun new s2 New Gun</a><a href="https://evil.test/guides/modernwarfare4/weapons/knife/s2/bad">Bad</a>'
        self.assertEqual(set(s.weapon_links(html)),{'new-gun'})
        self.assertEqual(s.weapon_links(html)['new-gun']['name'],'New Gun')
    def test_news(self):
        self.assertEqual(len(s.blog_links('<a href="/blog/2027/01/mw4-season-2">Season</a><a href="https://evil.test/blog/2027/01/mw4">Bad</a>',s.HUBS[0])),1)
        self.assertIn('Settings & interface',s.classify('controller sensitivity settings'))
        self.assertIn('Maps',s.classify('New multiplayer maps'))
    def test_snapshot_parity(self):
        data=json.loads(s.OUT.read_text())
        client=json.loads((ROOT/'data/content-intel.js').read_text().split('=',1)[1].strip().rstrip(';'))
        self.assertEqual(data,client)
        self.assertEqual(len({x['id'] for x in data['entries']}),len(data['entries']))
        self.assertTrue(all(x['source'].startswith('https://www.callofduty.com/') for x in data['entries']))
        self.assertTrue(all(x['categories'] for x in data['entries']))
    def test_parse_blog(self):
        rows=s.blog_records('<h1>Season 2</h1><h2>New Maps</h2><h3>Controller Settings</h3>', 'https://www.callofduty.com/blog/2027/01/mw4-season-2')
        self.assertEqual(len(rows),3)
        self.assertEqual(rows[0]['date'],'2027-01')
if __name__=='__main__':unittest.main()
