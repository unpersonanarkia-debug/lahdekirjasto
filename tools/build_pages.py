#!/usr/bin/env python3
"""Generoi etusivun, genresivut ja kauppasivun. Aja repon juuressa: python3 tools/build_pages.py
Kirjat ja genret määritellään tiedostossa data/books.json."""
import json,os,html
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D=json.load(open(os.path.join(ROOT,'data/books.json'),encoding='utf8'))
PAYHIP='https://payhip.com/Lahdekirjasto'
E=html.escape
def header(cur,cur_sub=None):
    items=[('etusivu','Etusivu','/etusivu/')]+[(g['slug'],g['title'],f"/{g['slug']}/") for g in D['genres']]
    def sub(s):
        sb=[b for b in D['books'] if b['genre']==s and b.get('menu')]
        return '<div class="sub">'+''.join(f'<a href="{b["url"]}"{" class=on" if b["slug"]==cur_sub else ""}>{E(b["menu"])}</a>' for b in sb)+'</div>' if sb else ''
    nav=''.join(f'<div class="it"><a href="{u}"{" class=on" if s==cur else ""}>{t}</a>{sub(s)}</div>' for s,t,u in items)
    return f'''<header class="site-header"><div class="in"><a class="brand" href="/etusivu/" aria-label="Lähdekirjasto, etusivu"><img src="/assets/img/logo-nav.png" alt="Lähdekirjasto"></a>
<button class="menu-btn" aria-label="Valikko">Valikko</button><nav>{nav}</nav><a class="ext" href="{PAYHIP}" target="_blank" rel="noopener">Suomennos omaksi &#8599;</a></div></header>'''
FOOT=f'''<footer class="site-footer"><p>Lähdekirjasto &middot; lahdekirjasto.fi</p>
<p>Alkuperäisteosten skannaukset: kunkin teoksen lähde on mainittu lukukokemuksen yhteydessä.</p>
<p><a href="{PAYHIP}" target="_blank" rel="noopener">Suomennetut alkuperäislähteet omaksi</a></p></footer>'''
def page(path,title,cur,body,desc,extra_head='',extra_body='',cur_sub=None):
    h=f'''<!doctype html><html lang="fi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><meta name="theme-color" content="#090e0a">
<link rel="icon" href="/assets/img/favicon.png"><link rel="stylesheet" href="/assets/css/site.css">{extra_head}</head><body>
{header(cur,cur_sub)}<main>{body}</main>{FOOT}<script src="/assets/js/site.js"></script>{extra_body}</body></html>'''
    p=os.path.join(ROOT,path.strip('/'),'index.html'); os.makedirs(os.path.dirname(p),exist_ok=True)
    open(p,'w',encoding='utf8').write(h)
books=D['books']
feat=sorted([b for b in books if b.get('featured_from')],key=lambda b:b['featured_from'])[-1]
# etusivu
cards=''.join(f'<a class="card" href="/{g["slug"]}/"><b>{E(g["title"])}</b><span>{E(g["blurb"])}</span></a>' for g in D['genres'])
body=f'''<section class="hero" id="featured"><div class="cv"><img data-f="img" src="{feat['cover']}" alt="Kirjan kansi"></div>
<div><div class="kicker">Menneisyyden lukukokemus</div><h1 data-f="title">{E(feat['title'])}</h1><p class="lead" data-f="blurb">{E(feat['blurb'])}</p>
<a class="btn" data-f="link" href="{feat['url']}">Koe menneisyys</a></div></section>
<h2>Genret</h2><div class="grid">{cards}</div>
<h2>Suomennos omaksi</h2><div class="shopbox"><p style="margin-top:0">Suomennetut alkuperäislähteet ovat saatavilla omaksi epub- ja pdf-muodossa.</p><a class="btn alt" href="/kauppa/">Hanki omaksi</a></div>'''
page('/etusivu/','Lähdekirjasto: historian lähteet suomeksi','etusivu',body,'Lähdekirjasto: vanhoja lähdeteoksia suomeksi. Menneisyyden lukukokemuksia ja suomennetut alkuperäislähteet omaksi.')
# genret
def shop(slug):
    sb=[b for b in D.get('shop_books',[]) if b['genre']==slug]
    if not sb: return ''
    it=''.join(f'<div class="item shop"><a href="{b["url"]}" target="_blank" rel="noopener"><img src="{b["cover"]}" alt="Kirjan kansi"></a><div><h3><a href="{b["url"]}" target="_blank" rel="noopener">{E(b["title"])}</a></h3><p style="margin:.2em 0 .5em;color:var(--muted)">{E(b["blurb"])}</p><a class="btn" href="{b["url"]}" target="_blank" rel="noopener">{E(b["label"])} &#8599;</a></div></div>' for b in sb)
    return f'<h2>Suomennetut kirjat</h2><div class="list">{it}</div>'
for g in D['genres']:
    bs=[b for b in books if b['genre']==g['slug']]
    if bs:
        items=''.join(f'<div class="item"><a href="{b["url"]}"><img src="{b["cover"]}" alt=""></a><div><span class="tag">Menneisyyden lukukokemus</span><h3><a href="{b["url"]}">{E(b["title"])}</a></h3><p style="margin:.2em 0 0;color:var(--muted)">{E(b["blurb"])}</p></div></div>' for b in bs)
        lst=f'<div class="list">{items}</div>'
    else: lst='<p class="soon">Ensimmäinen lukukokemus tulossa.</p>'
    body=f'''<h1>{E(g["title"])}</h1><p class="lead">{E(g["blurb"])}</p>
<h2>Koe menneisyys</h2>{lst}
{shop(g["slug"])}<h2>Suomennos omaksi</h2><div class="shopbox"><p style="margin-top:0">Genren suomennetut alkuperäislähteet (epub ja pdf) saat omaksi.</p><a class="btn" href="{PAYHIP}" target="_blank" rel="noopener">Hanki alkuperäislähde omaksi &#8599;</a> <a class="btn alt" href="/kauppa/">Kaikki suomennokset</a></div>'''
    page(f'/{g["slug"]}/',f'{g["title"]} | Lähdekirjasto',g['slug'],body,g['blurb'])
# kauppa
body=f'''<h1>Suomennos omaksi</h1><p class="lead">Suomennetut alkuperäislähteet saat omaksi epub- ja pdf-muodossa.</p>
<div class="shopbox"><a class="btn" href="{PAYHIP}" target="_blank" rel="noopener">Hanki suomennettu alkuperäislähde omaksi &#8599;</a></div>
<h2>Genreittäin</h2><div class="grid">{cards}</div>'''
page('/kauppa/','Suomennos omaksi | Lähdekirjasto','kauppa',body,'Lähdekirjaston suomennetut alkuperäislähteet omaksi epub- ja pdf-muodossa.')

# Gootit-lukija: historia/gootit/ (käsin ylläpidetty, käyttää hortus-sanitatis/lukija/-koodia)
# Gootit: alueen keskussivu (lukijanäyte upotettuna + alueen kirjat). Lukija: historia/gootit/isidore/ (käsin ylläpidetty)
gb=D.get('gootit_books',[])
items=''.join(f'<div class="item"><a href="{b["url"]}"{" target=_blank rel=noopener" if b.get("ext") else ""}><img src="{b["cover"]}" alt=""></a><div><h3><a href="{b["url"]}"{" target=_blank rel=noopener" if b.get("ext") else ""}>{E(b["author"])}: {E(b["title"])}</a></h3><p style="margin:.2em 0 .5em;color:var(--muted)">{E(b["blurb"])}</p><a class="btn alt" style="margin-top:4px" href="{b["url"]}"{" target=_blank rel=noopener" if b.get("ext") else ""}>{E(b["label"])}</a></div></div>' for b in gb)
body=f'''<h1>Gootit</h1><p class="lead">Goottien historian lähteet suomeksi. Alla näyte Isidorus Sevillalaisen goottien, vandaalien ja suevien historian suomennoksesta Berliinin käsikirjoituksen rinnalla.</p>
<iframe class="reader-frame" src="/historia/gootit/isidore/" title="Isidorus Sevillalainen: lukija" loading="lazy" allowfullscreen></iframe>
<p style="text-align:right;margin:.4em 0 0"><a href="/historia/gootit/isidore/">Avaa lukija koko ruudulle &#8599;</a></p>
<h2>Goottialueen kirjat</h2><div class="list">{items}</div>
<p class="soon">Lisää goottialueen lähteitä tulossa.</p>'''
page('/historia/gootit/','Gootit | Historia | Lähdekirjasto','historia',body,'Goottien historian lähteet suomeksi: Isidorus Sevillalainen ja muut goottialueen kirjat.',cur_sub='gootit')
print('ok')
