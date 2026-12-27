import json
import re
from time import sleep

import requests

from dataset import scientificList

url = 'https://en.wikipedia.org/api/rest_v1/page/summary/'
headers = {
    'User-Agent': 'Niklas Zöscher - n.zoescher@yahoo.de'
}

voegelListe= []


for i in range(len(scientificList)):
    vogel = scientificList[i].replace(" ","_")
    vogel_url =url+vogel

    response = requests.get(vogel_url, headers=headers)
    data = response.json()

    eintrag = {
        "wissenschaftlich": scientificList[i],
        "titel": data.get("title"),
        "text": data.get("extract"),
        "bild": data.get("thumbnail", {}).get("source", ),
        "link": data.get("content_urls", {}).get("desktop", {}).get("page"),
    }

    bild = eintrag["bild"]

    if bild is None:
        continue

    bild = re.sub(r"/\d+px-", f"/{500}px-", bild)
    eintrag["bild"] = bild

    print(f"Vogel {i} von 11227 ({(i/11227)*100}")
    voegelListe.append(eintrag)

    sleep(0.2)

with open("vogelparty/vogelparty_app/static/vogelparty_app/data/voegel.json", "w", encoding="utf-8") as datei:
    json.dump(voegelListe, datei, ensure_ascii=False, indent=2)




