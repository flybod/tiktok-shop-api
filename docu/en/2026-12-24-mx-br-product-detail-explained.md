# How to look up a known TikTok Shop product in Mexico or Brazil

If your team has already found a TikTok Shop listing and wants an internal system to research it, the product detail API can look up details by product ID. Bodapi provides a product detail endpoint for Mexico (`MX`) and Brazil (`BR`).

## A business example

A foreign-trade team may be organizing a list of potential products for Brazil. A colleague has supplied the TikTok Shop product ID for one listing. The system can send the market code and product ID to the endpoint, then pass the returned response to the team for review.

This lookup can fit into a product research or product intelligence workflow. It requires a known product ID, and the exact content depends on the response returned by the endpoint.

## What goes into the request

The endpoint uses `POST` and requires the `X-Bodapi-Key` header. The request body needs the string fields `region` and `product_id`. The documented region codes are `MX` and `BR`, with `MX` as the default.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info-v1" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"MX","product_id":"YOUR_MX_PRODUCT_ID"}'
```

The product ID is a placeholder. Replace it with an ID for the target market, and keep the API key in an environment variable or secrets manager.

## What the public example shows

The official success example is `{ "code": 0, "data": {} }`. The public page does not list product fields inside `data`. You can inspect the actual response in the [Mexico and Brazil product detail Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) before deciding how to use it in internal workflows.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For a tailored market or product-data workflow, use the [contact page](https://bodapi.com/contact).
