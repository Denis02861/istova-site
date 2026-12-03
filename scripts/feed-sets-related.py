#!/usr/bin/env python3
"""Сеты фида offers.yml: добавить в маленькие сеты предложения, которые показаны на странице сета.

Почему (03.12.2026): Вебмастер держит фид в статусе SETS_CHECK_FAILED с кодом
QUALITY_CHECK_TOO_FEW_GROUPS («передайте больше предложений и сетов»), хотя сетов 34 и 33 из них
в поиске. 17 сетов были из одного предложения, ещё 11 из двух. Предположение: служба качества
не собирает подборку из одного-двух элементов.

Что делает (идемпотентно): берёт собранную страницу сета из out/, находит на ней ссылки на страницы
практик и программ и кладёт предложения этих страниц в сет. Только для сетов,
где меньше MIN предложений. «Для двоих» не трогаем: там ссылки на одиночные страницы.
Запуск после сборки: npm run build && python3 scripts/feed-sets-related.py
"""
import re
from collections import defaultdict
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FEED = ROOT / "public" / "offers.yml"
OUT = ROOT / "out"
MIN = 3
SKIP = {"s-dvoih"}
LINK = re.compile(r'href="(/(?:praktiki|programs)/[a-z-]+/)"')  # сертификат в меню на каждой странице, не берём

path = lambda u: "/" + u.split("://", 1)[1].split("/", 1)[1].split("?")[0].split("#")[0]

s = FEED.read_text(encoding="utf-8")
sets = re.findall(r'<set id="([^"]+)">\s*<name>[^<]*</name>\s*<url>([^<]*)</url>', s)
offers = re.findall(r'<offer id="([^"]+)".*?<url>([^<]*)</url>.*?<set-ids>([^<]*)</set-ids>', s, re.S)
by_page = defaultdict(list)  # страница → её предложения
member = {}
for oid, url, sids in offers:
    by_page[path(url)].append(oid)
    member[oid] = sids.split(",")
size = defaultdict(int)
for sids in member.values():
    for x in sids: size[x] += 1

added = {}
for sid, url in sets:
    if sid in SKIP or size[sid] >= MIN:
        continue
    html = (OUT / path(url).strip("/") / "index.html").read_text(encoding="utf-8")
    for page in sorted(set(LINK.findall(html))):
        for oid in by_page.get(page, []):
            if sid not in member[oid]:
                member[oid].append(sid)
                added.setdefault(sid, []).append(oid)

def fix(m):
    o = m.group(0)
    return re.sub(r"<set-ids>.*?</set-ids>", f"<set-ids>{','.join(member[m.group(1)])}</set-ids>", o)
s = re.sub(r'<offer id="([^"]+)".*?</offer>', fix, s, flags=re.S)
s = re.sub(r'<yml_catalog date="[^"]*">',
           f'<yml_catalog date="{datetime.now(timezone(timedelta(hours=3))):%Y-%m-%dT%H:%M:%S}+03:00">', s, count=1)
FEED.write_text(s, encoding="utf-8")
for sid, ids in added.items():
    print(f"{sid}: +{len(ids)} {' '.join(ids)}")
