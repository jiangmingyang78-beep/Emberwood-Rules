"""Check the audit evidence offline. Python 3.9+, standard library only."""
from pathlib import Path
import json, csv, re, hashlib, sys
root = Path(__file__).resolve().parent.parent
def read(name):
    return (root/name).read_text(encoding='utf8')
def require(test, msg):
    if not test:
        raise ValueError(msg)
for file in root.rglob('*.md'):
    for link in re.findall(r'\]\(([^)]+)\)',file.read_text(encoding='utf8')):
        if not link.startswith('https://'):
            require((file.parent/link).is_file(), link)
for seed, n, missing, wet in [(6047,65269,34423,11),(1788740518,71758,36575,26),(1485856461,71320,36618,4)]:
    v=json.loads(read(f'evidence/{seed}.json'))
    require(v['seed']==seed and v['steps']==864 and v['ecoTicks']==288,seed)
    require(v['initialLandWithoutIndex0']==sum(v['observedLandscapeSchedule'].values())==n,seed)
    require(v['never']==v['observedLandscapeSchedule']['0']==missing,seed)
    require(v['scanOnly']['ecology']=={'0':96767,'3':48384} and v['scanOnly']['proposed']=={'1':145151},seed)
    f=v['fireTest'][0]
    require(v['seenWetFireCandidates']==wet and f['accepted'] and f['near']<=.02<f['depth'],seed)
refs=json.loads(read('evidence/github.json'))
require((len(set(r['repo'] for r in refs)),len(set(r['file'] for r in refs)),len(refs))==(13,17,20),'index')
for r in refs:
    a,b=r['lines']
    url=f"https://github.com/{r['repo']}/blob/{r['commit']}/{r['file']}#L{a}-L{b}"
    require(url==r['url'] and url in read('audit/03-GitHub.md') and re.fullmatch('[a-f0-9]{40}',r['commit']),url)
    if len(sys.argv)>1:
        file=Path(sys.argv[1])/(r['repo'].split('/')[-1]+'_'+Path(r['file']).name)
        data=file.read_bytes()
        require(hashlib.sha256(data).hexdigest()==r['sha256'] and 1<=a<=b<=len(data.splitlines()),url)
rows=list(csv.reader(read('examples/decisions.csv').splitlines()))[1:]
for row in rows:
    scores=list(map(int,row[1:9]))
    require(len(scores)==8 and all(0<=x<=2 for x in scores) and sum(scores)==int(row[9]),row)
print('PASS: links, 3 seeds, 20 source references, 4 example scores')
