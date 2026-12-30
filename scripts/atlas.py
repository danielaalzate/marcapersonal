"""Build a bilingual portfolio lab from museum and programme metadata, never images or recordings.
Run with python scripts/atlas.py <folder containing moma.csv (Artworks.csv) and concerts.json (complete.json)>.
Source URLs and limits are in the methodology served by the site.
"""
from pathlib import Path
import collections as c, csv, json, re, sys, unicodedata, hashlib
base=Path(sys.argv[1])
out=Path('library')
out.mkdir(exist_ok=True)
def clean(t):return ' '.join((t or '').split())
def slug(t):return re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',t.lower()).encode('ascii','ignore').decode()).strip('-')[:60].strip('-')
def person(t):
    x=clean(t).split(', ',1)
    return ' '.join(x[::-1]) if len(x)==2 and ' / ' not in t else clean(t)
def top(counter,n=1):return counter.most_common(n)
def select(ls,k=5):
    return [ls[round(i*(len(ls)-1)/(min(k,len(ls))-1))] for i in range(min(k,len(ls)))]
def num(t):
    try:return round(float(t),1)
    except ValueError:return 0
art={'Architecture':'architecture','Mies van der Rohe Archive':'architecture','Frank Lloyd Wright Archive':'architecture','Drawing':'drawing','Painting':'painting','Photograph':'photography','Print':'prints','Illustrated Book':'books','Design':'design','Sculpture':'sculpture','Installation':'installation','Video':'film','Film':'film','Multiple':'design','Collage':'collage','Textile':'design','Periodical':'books'}
inst={'Piano':'piano','Violin':'violin','Cello':'cello','Viola':'viola','Flute':'flute','French Horn':'brass','Trumpet':'brass','Trombone':'brass','Tuba':'brass','Bassoon':'winds','Oboe':'winds','Clarinet':'winds','Percussion':'percussion','Double Bass':'strings','Harp':'strings','Guitar':'strings','Harpsichord':'keys','Organ':'keys','Soprano':'soprano','Tenor':'tenor','Baritone':'baritone','Bass':'bass','Mezzo-Soprano':'mezzo','Contralto':'mezzo','Bass-Baritone':'baritone','Vocalist':'voice','Singer':'voice','Dancer':'dance'}
def family(t):
    for k,reg in [('concertos','CONCERTO|CONCERTINO'),('symphonies','SYMPHONY|SINFONIA'),('overtures','OVERTURE|OUVERTURE'),('chamber','QUARTET|QUINTET|TRIO|SONATA|SEXTET|OCTET'),('suites','SUITE|DANCES|WALTZ|BALLET'),('choral','REQUIEM|MASS |CANTATA|PSALM')]:
        if re.search(r'\b(?:'+reg+r')',t.upper()):return k
    return 'orchestra'
artists=c.defaultdict(dict)
with (base/'moma.csv').open(encoding='utf-8-sig',newline='') as f:
 for r in csv.DictReader(f):
    i=r['ConstituentID']; name=clean(r['Artist']); title=clean(r['Title']); medium=clean(r['Medium']); date=clean(r['Date'])
    year=re.search(r'\b(1[5-9]\d\d|20[012]\d)\b',date)
    if not (i.isdigit() and r['Cataloged']=='Y' and r['URL'].endswith('/works/'+r['ObjectID']) and year and name and 3<=len(title)<=125 and 2<len(medium)<120 and len(date)<=40 and len(name)<72 and slug(name) and r['Classification'] in art):continue
    if re.search('unknown|unidentified|anonymous|various artists|unattributed|artist not|manufacturer unknown|\\?',name,re.I):continue
    if int(year[1])>2026:continue
    w,h=num(r['Width (cm)']),num(r['Height (cm)'])
    artists[(i,name)][title.casefold()]=[int(year[1]),title,date,medium,art[r['Classification']],int(r['ObjectID']),w,h]
arts=[]
for (i,name),rows in artists.items():
    ls=sorted(rows.values())
    if len(ls)<3:continue
    kinds=c.Counter(l[4] for l in ls)
    medium=len(set(l[3] for l in ls))
    if medium<2 and ls[-1][0]==ls[0][0] and len(set(tuple(l[6:]) for l in ls))<2:continue
    k=top(kinds)[0][0]
    if k=='prints' and any('etching' in l[3].lower() for l in ls):k='etching'
    if k=='prints' and any('lithograph' in l[3].lower() for l in ls):k='lithography'
    if k=='drawing' and any('watercolor' in l[3].lower() for l in ls):k='watercolor'
    series=select(ls)
    if k in ['etching','watercolor','lithography']:
        tag='lithograph' if k=='lithography' else k
        if not any(tag in l[3].lower() for l in series):
            series[len(series)//2]=next(l for l in ls if tag in l[3].lower())
            series.sort()
    arts.append(dict(t='a',s=slug(name)+'-'+i,n=name,k=k,c=len(ls),m=medium,r=series,b=top(kinds,4)))
del artists
solo=c.defaultdict(dict); works=c.defaultdict(dict)
for program in json.load(open(base/'concerts.json',encoding='utf-8'))['programs']:
    if program['orchestra']!='New York Philharmonic' or not program.get('damRecordID') or not program['concerts']:continue
    date=program['concerts'][0]['Date'][:10]
    if date>'2026-12-29':continue
    pid=program['damRecordID']; venue=clean(program['concerts'][0].get('Venue'))
    pieces={}
    for w in program['works']:
        wid=w['ID'].split('*')[0]; title=clean(w.get('workTitle')); author=clean(w.get('composerName'))
        if author.endswith(',') or re.search('^anthem|^demonstration|^speaker|^arranger|^unassigned|^arranged|^not credited',author,re.I) or not wid.isdigit() or wid=='0' or not author or not title or not slug(title) or len(title)>115 or len(author)>70 or re.search('traditional|unknown|various|anonymous|unidentified|miscellaneous|no composer',author,re.I) or re.search('intermission|national anthem|star.spangled|^encore|^remarks|^speech|^announcement|^discussion|untitled',title,re.I):continue
        comp=person(author)
        pieces[wid]=(comp,title)
        for s in w['soloists']:
            nm=clean(s.get('soloistName')); role=s.get('soloistInstrument')
            if role in inst and ', ' in nm and len(nm)<53 and not re.search(r'unknown|unidentified|\?|various|no soloist',nm,re.I) and slug(nm):
                solo[person(nm)][(pid,wid)]=[date,comp,title,role,pid,venue]
    for wid,(comp,title) in pieces.items():
        others=[v for j,v in pieces.items() if wid!=j and v!=(comp,title)]
        if others:works[(wid,comp,title)][pid]=[date,venue,others]
music=[]
for name,rows in solo.items():
    ls=sorted(rows.values()); authors=c.Counter(l[1] for l in ls)
    roles=c.Counter(l[3] for l in ls); role=top(roles)[0][0]
    pids=set(); ids=set(); show=[]
    for l in ls:
        if l[4] in pids or tuple(l[1:3]) in ids:continue
        ids.add(tuple(l[1:3]));pids.add(l[4]);show.append(l)
    if len(show)<3 or len(authors)<2:continue
    music.append(dict(t='m',n=name,s=slug(name)+'-'+slug(role),k=inst[role],c=len(set(l[4] for l in ls)),m=len(authors),b=top(authors,3),r=select(show)))
rep=[]
for (wid,comp,title),rows in works.items():
    if len(rows)<5:continue
    ls=sorted(rows.items(),key=lambda i:i[1][0])
    pairs=c.Counter(pair for pid,l in ls for pair in set(l[2]))
    if len(pairs)<4 or len(set(p[0] for p in pairs))<3:continue
    ordered=sorted(pairs,key=lambda p:(-pairs[p],p))
    show=[];used=set()
    for pair in ordered:
        if pair[0] in used:continue
        pid,(date,venue,_)=next((pid,l) for pid,l in reversed(ls) if pair in l[2])
        show.append([date,*pair,pairs[pair],pid,venue]);used.add(pair[0])
        if len(show)==4:break
    rep.append(dict(t='r',s=slug(comp+'-'+title)+'-'+wid,n=comp+' · '+title,k=family(title),c=len(rows),m=len(pairs),r=show,b=[ls[0][1][0],ls[-1][1][0]]))
print('candidates',len(arts),len(music),len(rep))
seen=set();rows=[]
for items,count in [(arts,2100),(music,1100),(rep,4000)]:
 for item in sorted(items,key=lambda i:(-i['c'],-i['m'],i['s'])):
    key=(item['t'],item['s']);key2=(item['t'],item['n'].casefold())
    if key in seen or key2 in seen:continue
    seen.update([key,key2]); rows.append(item);count-=1
    if not count or len(rows)>=4000:break
assert len(rows)==4000
rows.sort(key=lambda i:(i['k'],i['n'].casefold()))
print(c.Counter(r['k'] for r in rows))
# Load one detailed record at a time, keeping a lightweight search index.
compact=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
idx=[[r['t'],r['s'],r['n'],r['k'],r['c']] for r in rows]
(out/'records.js').write_text('export const index='+compact(idx)+';\nexport const data='+compact([compact([r['m'],r['r'],r['b']]) for r in rows])+';\n',encoding='utf-8')
print((out/'records.js').stat().st_size)
for title in ['Martha Argerich','Pablo Picasso','Zaha Hadid','Clara Schumann','Le Corbusier']:
 print([i[:2] for i in idx if i[2]==title])
for filename in ['moma.csv','concerts.json']:
 print(filename,hashlib.sha256((base/filename).read_bytes()).hexdigest())
