import glob,json,os,yaml,collections,xml.dom.minidom as x
fm={f:yaml.safe_load(open(f,encoding='utf-8').read().split('---')[1]) for f in glob.glob('content/**/*.md',recursive=True) if f!='content/tools/_index.md'}
url=lambda d:d.get('url','/')
P={url(d):d for d in fm.values()}
hubs=[d for f,d in fm.items() if f.startswith('content/hub-')];tools=[d for f,d in fm.items() if f.startswith('content/tools/')]
svg=glob.glob('static/thumbs/*.svg');[x.parse(f) for f in svg]
dup=lambda k:[v for v,n in collections.Counter(d[k] for d in fm.values()).items() if n>1]
print('files',len(fm),'unique urls',len(P),'hubs',len(hubs),'singles',len(tools),'svg',len(svg),'distinct',len({open(f,'rb').read() for f in svg}))
print('all draft',all(d.get('draft') for d in hubs+tools),'blank',sum(not d['title'] or not d['h1'] for d in fm.values()))
print('dup titles',dup('title'),'dup h1',dup('h1'))
json.dump(sorted(P),open('/tmp/built.json','w'))
