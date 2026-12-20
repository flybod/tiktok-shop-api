# Connect a vendor roster to TikTok Shop information

Foreign-trade teams often keep supplier or competitor shops in a CRM, spreadsheet, or internal data warehouse. If a record includes a TikTok Shop ID or seller ID, Bodapi's shop information endpoint can look up shop details for a shop-research workflow.

## Query with an identifier you already have

The shop information endpoint uses `POST` and requires the `X-Bodapi-Key` header. Its official schema lists three optional string parameters: `region`, `shop_id`, and `seller_id`. Build a JSON request using an identifier from your roster, and confirm supported combinations in the endpoint Playground.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"YOUR_REGION_CODE","seller_id":"YOUR_SELLER_ID"}'
```

The market and seller values are placeholders. Keep the API key in an environment variable or secrets manager rather than in source control.

## Add the lookup to supplier research

An application can read a supplier record from a CRM, call the endpoint with an existing shop or seller identifier, then store the query time, submitted identifier, and raw response for team review. Map only response fields that you have confirmed in your account. Your application can schedule refreshes, retain history, and route reminders according to project needs.

The official product page describes this endpoint as a shop metadata and details lookup. The public page does not list response JSON fields or provide a concrete response example. Inspect the [shop information Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info) before mapping fields into your system. The endpoint page lists HTTP status codes 200, 401, 402, 403, 422, 423, 429, and 502; configure handling according to the page and your client policy.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For a tailored shop-data integration or monitoring workflow, use the [contact page](https://bodapi.com/contact).
