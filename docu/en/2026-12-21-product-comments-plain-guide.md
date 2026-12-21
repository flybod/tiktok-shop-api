# A plain-language guide to the TikTok Shop product comments API

When comparing products on TikTok Shop, a team may want to include comment data in its research. The product comments API is an endpoint for querying comments about a product. It supports time sorting and cursor pagination, so an application can read results in pages.

## A product research example

A team can select a listing from its product catalog and submit that product's ID to query comments. The response can be considered as one input to the team's product research workflow. Analysts can associate the response with an internal product record and decide how to review it based on the fields actually returned.

The endpoint documentation does not publish the fields inside individual comment records. Its public example shows only `{ "code": 0, "data": {} }` and does not specify whether comment text or other comment attributes are included. Check the account response in the [product comments Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) before deciding how your team will use the data.

## What you need for a request

The endpoint uses `POST` and requires the `X-Bodapi-Key` header. The request body needs `region` and `product_id`. `cursor` is an optional integer that starts at `1`. Documented region codes are `TH`, `VN`, `ID`, `SG`, `MY`, and `PH`.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"MY","product_id":"PRODUCT_ID_FROM_YOUR_CATALOG"}'
```

Use the market code and product ID for the same target listing. For later pages, follow the current cursor instructions in the Playground. Keep the API key in an environment variable or secrets manager, not in source control.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). To connect comment data to an existing research or monitoring system, use the [contact page](https://bodapi.com/contact) to discuss a tailored workflow.
