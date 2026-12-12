import copy,json,sys,unittest
from pathlib import Path
from datetime import date
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
from publish_weapons import merge
class PublisherTests(unittest.TestCase):
    def test_review_gate_and_stable_ids(self):
        roster=json.loads((ROOT/'data/weapons.json').read_text())
        catalog=json.loads((ROOT/'data/attachments.json').read_text())
        w=copy.deepcopy(next(x for x in roster if x['id']=='jak-12'))
        w['id']='test-new-weapon'; w['name']='Test New Weapon'
        entry={'approved':False,'weapon':w,'gunsmith':copy.deepcopy(catalog['specs']['jak-12']),'releasedOn':'2027-01-01','releaseSource':w['sourceUrls'][0]}
        self.assertEqual(merge(roster,catalog,[entry],date(2027,2,1)),[])
        entry['approved']=True
        self.assertEqual(merge(roster,catalog,[entry],date(2026,12,5)),[])
        self.assertEqual(merge(roster,catalog,[entry],date(2027,2,1)),['test-new-weapon'])
        self.assertEqual(merge(roster,catalog,[entry],date(2027,2,1)),[])
        self.assertEqual(len(roster),len(catalog['specs']))
    def test_invalid_batch_does_not_mutate(self):
        roster=json.loads((ROOT/'data/weapons.json').read_text())
        catalog=json.loads((ROOT/'data/attachments.json').read_text())
        before=copy.deepcopy((roster,catalog))
        w=copy.deepcopy(next(x for x in roster if x['id']=='jak-12'))
        w.update(id='test-new-weapon',name='Test New Weapon')
        entry={'approved':True,'weapon':w,'gunsmith':copy.deepcopy(catalog['specs']['jak-12']),'releasedOn':'2026-12-02','releaseSource':w['sourceUrls'][0]}
        invalid=copy.deepcopy(entry)
        invalid['weapon']['id']='other-test-weapon'
        with self.assertRaises(ValueError):
            merge(roster,catalog,[entry,invalid],date(2026,12,11))
        self.assertEqual((roster,catalog),before)
if __name__=='__main__':unittest.main()
