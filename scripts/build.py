"""Content, data and SVG thumbnails from planning.xlsx. Usage: python scripts/build.py planning.xlsx"""
import sys,os,re,json,hashlib,shutil,unicodedata,openpyxl
from html import escape
HUBS=[('symbols','/symbols/','Symbole','#2563eb'),('emoji','/emoji/list/','Emoji','#d97706'),('text','/cool-text/','Narzędzia tekstowe','#0f766e'),
('random','/random/','Generatory losowe','#7c3aed'),('time','/time/','Czas i minutniki','#0369a1'),('size','/actual-size/','Rzeczywisty rozmiar i linijka','#a16207'),
('test','/test/','Testy urządzeń i ekranu','#1d4ed8'),('game','/game/','Gry','#dc2626'),('pdf','/pdf/','Narzędzia PDF','#b91c1c'),
('image','/image/','Narzędzia do obrazów','#047857'),('media','/media/','Audio i wideo','#9333ea'),('file','/file/','Pliki i narzędzia deweloperskie','#475569')]
HUBMETA={'symbols':('shapes','Znaki, strzałki i glify gotowe do wklejenia.'),'emoji':('smile','Lista emoji i strony pojedynczych znaków.'),'text':('type','Czcionki, wielkość liter i czyszczenie tekstu.'),'random':('dices','Koło fortuny, liczby i hasła.'),'time':('clock','Czas na świecie, stopery i minutniki.'),'size':('ruler','Linijka i przedmioty w skali 1:1.'),'test':('monitor-smartphone','Klawiatura, mysz, ekran i kamera.'),'game':('gamepad-2','Gry działające w przeglądarce.'),'pdf':('file-text','Łączenie, dzielenie i konwersja PDF.'),'image':('image','Edycja i konwersja obrazów.'),'media':('audio-lines','Nagrywanie i konwersja dźwięku i wideo.'),'file':('code-xml','Base64, JSON, hash i kody QR.')}
CAT={'Symbols':'Symbole','Emoji Lists':'Listy emoji','Emoji Pages':'Strony emoji','Text Tools':'Narzędzia tekstowe','Social Tools':'Narzędzia społecznościowe',
'Random Generators':'Generatory losowe','Timers and Clocks':'Minutniki i zegary','World Time and Markets':'Czas na świecie i rynki','Actual Size and Ruler':'Rzeczywisty rozmiar i linijka',
'Device Tests and Screen':'Testy urządzeń i ekranu','Games and 3D Worlds':'Gry i światy 3D','PDF Tools':'Narzędzia PDF','Image and Photo Tools':'Narzędzia do obrazów i zdjęć',
'Audio, Video and Recorder':'Audio, wideo i dyktafon','Developer and File Tools':'Narzędzia deweloperskie i plikowe','QR and Generators':'Kody QR i generatory','Calculators and Study':'Kalkulatory i nauka','Home':'Strona główna'}
FIX={'/emoji/list/lgbt/':'Flagi i emoji LGBT','/emoji/pirate-flag/':'🏴‍☠️ Flaga piracka','/emoji/rainbow-flag/':'🏳️‍🌈 Tęczowa flaga','/emoji/transgender-flag/':'🏳️‍⚧️ Flaga osób transpłciowych','/cool-text/':'Generator czcionek'}
def plain(s): return re.sub(r'\s+',' ',''.join(c for c in s if unicodedata.category(c) not in('So','Sk','Mn','Me','Cf','Co','Cs','Cn'))).strip(' -:') or s
def name(u): return u.strip('/').replace('/','--')
def md(path,fm,body=''):
    os.makedirs(os.path.dirname(path),exist_ok=True)
    open(path,'w',encoding='utf-8').write('---\n'+''.join(f'{k}: {json.dumps(v,ensure_ascii=False)}\n' for k,v in fm.items())+'---\n'+body)
ws=openpyxl.load_workbook(sys.argv[1])['URLs by category']
col={c.value:i for i,c in enumerate(ws[1])}
rows=[{k:r[i] for k,i in col.items()} for r in ws.iter_rows(min_row=2,values_only=True) if r[col['slug']]]
for d in('content','static/thumbs','data'): shutil.rmtree(d,ignore_errors=True)
os.makedirs('static/thumbs');os.makedirs('data')
hubkey={u:k for k,u,*_ in HUBS};color={u:c for _,u,_,c in HUBS};items={k:[] for k in hubkey.values()};done=set()
def hubfm(k,u,t,cat): return dict(title=t,h1=t,slug=u.strip('/').split('/')[-1],url=u,category=cat,hub=k,draft=True)
for r in rows:
    u=r['slug']
    if u=='/': continue
    t=FIX.get(u) or str(r['title']).replace('\uf8ff','').strip()
    h=FIX.get(u) if u in FIX else (str(r['h1']).strip() if r['h1'] else plain(t))
    if u.startswith('/generator/qr-code/'): h=t
    cat=CAT[r['category']]
    if u in hubkey:
        fm=hubfm(hubkey[u],u,t,cat);fm['h1']=h;md(f'content/hub-{fm["hub"]}/_index.md',fm);done.add(u);continue
    k=hubkey.get(r['main hub'],'')
    md(f'content/tools/{name(u)}.md',dict(title=t,h1=h,slug=u.strip('/').split('/')[-1],url=u,category=cat,hub=k,draft=True,css=[f'css/{name(u)}.css'],js=[f'js/{name(u)}.js']))
    if k: items[k].append([u,h])
    g=t.split(' ')[0] if unicodedata.category(t[0]) in('So','Sm','No') else plain(h)[:2]
    b=hashlib.sha256(u.encode()).digest();c=color.get(r['main hub'],'#334155')
    dots=''.join(f'<circle cx="{b[i]*320//255}" cy="{b[i+1]*180//255}" r="{8+b[i+2]%34}" fill="{c}" opacity=".{10+b[i+3]%12}"/>' for i in range(0,20,4))
    label=escape(h if len(h)<=34 else h[:33]+'…')
    open(f'static/thumbs/{name(u)}.svg','w',encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img"><title>{escape(h)}</title><rect width="320" height="180" fill="#f8fafc"/>{dots}<g text-anchor="middle" font-family="system-ui,sans-serif"><text x="160" y="100" font-size="60" fill="{c}">{escape(g)}</text><text x="160" y="155" font-size="17" fill="#0f172a">{label}</text></g></svg>')
    done.add(u)
for k,u,n,c in HUBS:
    if u not in done: md(f'content/hub-{k}/_index.md',hubfm(k,u,n,n))
md('content/_index.md',dict(title='PL – darmowe narzędzia online',h1='Darmowe narzędzia online',slug='',category='Strona główna'));done.add('/')
open('content/tools/_index.md','w').write('---\nbuild:\n  render: never\n  list: never\n---\n')
TODO='[UZUPEŁNIJ: nazwa, adres i e-mail operatora]'
for s,t,body in [('about','O nas','PL to serwis z narzędziami online po polsku. Strony narzędzi są w przygotowaniu.'),
('contact','Kontakt',f'Dane kontaktowe: {TODO}'),
('privacy-policy','Polityka prywatności',f'## Administrator danych\n{TODO}\n\n## Jakie dane przetwarzamy\nSerwer może zapisywać adres IP i dane techniczne przeglądarki w logach, aby zapewnić działanie i bezpieczeństwo serwisu. Nie prowadzimy kont użytkowników ani analityki.\n\n## Pliki cookie i reklamy\nSerwis obecnie nie używa reklamowych ani analitycznych plików cookie. Przed włączeniem reklam poprosimy o zgodę.\n\n## Twoje prawa (RODO)\nMasz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i sprzeciwu, a także skargi do Prezesa UODO.'),
('terms','Regulamin',f'Korzystanie z serwisu jest bezpłatne. Narzędzia udostępniamy bez gwarancji. Operator: {TODO}'),
('sitemap','Mapa strony','')]:
    fm=dict(title=t,h1=t,slug=s,url=f'/{s}/',category='Informacje')
    if s=='sitemap': fm['layout']='sitemap-page'
    md(f'content/{s}.md',fm,body+'\n')
json.dump([dict(key=k,url=u,name=n,color=c,icon=HUBMETA[k][0],desc=HUBMETA[k][1]) for k,u,n,c in HUBS],open('data/hubs.json','w',encoding='utf-8'),ensure_ascii=False)
rel={u:[L[(i+j)%len(L)] for j in range(1,min(9,len(L)))] for L in items.values() for i,(u,_) in enumerate(L)}
json.dump(rel,open('data/related.json','w'),ensure_ascii=False)
json.dump(sorted(done),open('data/done.json','w'))
print('rows',len(rows),'done',len(done))
