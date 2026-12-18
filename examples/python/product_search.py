"""Search TikTok Shop products with Bodapi's API.

Set BODAPI_API_KEY and BODAPI_API_BASE_URL in your environment before running.
"""
import os
import requests

API_KEY = os.environ["BODAPI_API_KEY"]
API_BASE_URL = os.environ["BODAPI_API_BASE_URL"].rstrip("/")
ENDPOINT = "/api/tiktok-app-data/v1/tiktok-app-product-search"

response = requests.post(
    f"{API_BASE_URL}{ENDPOINT}",
    headers={
        "X-Bodapi-Key": API_KEY,
        "Content-Type": "application/json",
    },
    json={"region": "TH", "keyword": "wireless earbuds", "cursor": "0"},
    timeout=30,
)
response.raise_for_status()
result = response.json()
print(result)

# Inspect the live response schema before relying on fields inside result["data"].
