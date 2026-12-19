#!/usr/bin/env python3
"""Luo Hortus Sanitatis -lukijan osasivut: hortus-sanitatis/osa-N/index.html (jaettu koodi kansiossa lukija/)."""
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OSAT={1:'Yrteistä ja kasveista',2:'Yrteistä ja kasveista, jatkuu',3:'Yrteistä ja kasveista, jatkuu · Virtsoista ja niiden lajeista',4:'Eläimistä ja matelijoista · Linnuista ja lentävistä',5:'Kaloista ja uivista · Kivistä ja maan suonissa syntyvistä · Lääketieteellinen hakemisto'}
DESC='Verkkolukija vuoden 1497 latinankielisen yrttikirjan Hortus Sanitatis (myös Ortus Sanitatis) suomennokselle. Vasemmalla alkuperäisen kirjan skannaus, oikealla suomennos. Sisällysluettelo, haku, tekstin koon säätö.'
for n,t in OSAT.items():
    opts=''.join(f'<option value="/hortus-sanitatis/osa-{k}/"{" selected" if k==n else ""}>Osa {k}: {v}</option>' for k,v in OSAT.items())
    h=f'''<!doctype html><html lang="fi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Terveyden Puutarha (Hortus Sanitatis), osa {n}: {t} | Lähdekirjasto</title><meta name="description" content="{DESC}"><link rel="icon" href="/assets/img/favicon.png"><link rel="stylesheet" href="../lukija/style.css"></head><body>
<div id="top"><a class="btn" href="/etusivu/" id="bBack" style="text-decoration:none;display:inline-block" aria-label="Lähdekirjasto, etusivu">‹<span class="bt"> Lähdekirjasto</span></a><button class="btn" id="bToc">Sisältö</button><select class="btn" id="osaSel" aria-label="Osa" onchange="location.href=this.value">{opts}</select><div class="ttl">Terveyden Puutarha · Hortus Sanitatis · osa {n}</div><button class="btn" id="bSm">A−</button><button class="btn" id="bLg">A+</button><button class="btn" id="bSrch">Haku</button></div>
<div id="stage"><div id="spread"><div class="pg" id="L"><img id="scan" alt="Skannaus"></div><div class="pg" id="R"><div id="frame"><div id="flow"></div></div><div id="folio"></div></div></div></div>
<div id="bot"><button class="btn" id="bPrev">‹</button><input id="rng" type="range" min="0" value="0"><input id="pn" aria-label="Sivu"><button class="btn" id="bNext">›</button></div>
<div class="panel" id="toc"></div><div class="panel" id="srch"><input id="q" placeholder="Hae nimeä tai sanaa…"><div id="res"></div></div>
<script src="data.js"></script><script src="../lukija/app.js"></script></body></html>'''
    d=os.path.join(ROOT,'hortus-sanitatis',f'osa-{n}'); os.makedirs(d,exist_ok=True)
    open(os.path.join(d,'index.html'),'w',encoding='utf8').write(h)
open(os.path.join(ROOT,'hortus-sanitatis','index.html'),'w',encoding='utf8').write('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/hortus-sanitatis/osa-1/#kansi"><link rel="canonical" href="/hortus-sanitatis/osa-1/"><title>Hortus Sanitatis</title><a href="/hortus-sanitatis/osa-1/">Hortus Sanitatis, osa 1</a>')
print('ok')
