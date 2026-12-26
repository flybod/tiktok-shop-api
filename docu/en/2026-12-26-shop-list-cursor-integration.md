# Integrate shop product lists by validating cursor behavior

When adding a TikTok Shop shop product list to a data system, let the actual endpoint response and Playground guidance determine pagination state. Bodapi's shop product list endpoint provides an optional string `cursor` parameter for paginated requests.

## Build the first request

The endpoint uses `POST` and requires the `X-Bodapi-Key` header. The official schema lists these optional string body fields: `region`, `shop_id`, `seller_id`, and `cursor`. This example queries with a shop ID:

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-list" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"VN","shop_id":"YOUR_SHOP_ID"}'
```

The shop ID is a placeholder. Adjust the request to the target shop and field combinations confirmed in the endpoint Playground. Store the API key in an environment variable or secrets manager.

## Let the live response guide pagination

The official page describes `cursor` as a pagination cursor, but it does not publish a non-empty response example or pagination response schema. Save the raw response and request parameters, then use the [shop product list Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list) to confirm how to supply the next-page cursor and when pagination ends. Do not hardcode a cursor field name or product field name before confirming the response structure.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For a tailored shop catalog synchronization or data integration plan, use the [contact page](https://bodapi.com/contact).
