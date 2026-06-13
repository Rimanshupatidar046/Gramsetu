import urllib.request
import json
import ssl
import sys

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

def get_images(query):
    url = f"https://unsplash.com/napi/search/photos?query={query}&per_page=15"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, context=ctx) as response:
            data = json.loads(response.read().decode())
            return [img['id'] for img in data['results']]
    except Exception as e:
        print(f"Error fetching {query}: {e}")
        return []

queries = ["truck"]
for q in queries:
    ids = get_images(q)
    print(f"{q}: {ids}")
