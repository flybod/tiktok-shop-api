# Monitor TikTok Shop assortments at the shop level

Foreign-trade and e-commerce teams often need to follow a shop's catalog, not only a shortlist of individual products. Bodapi's shop product list endpoint can serve as a data source for a monitoring workflow built around known shop or seller identifiers.

## Build a shop watchlist

Keep a list of target markets and shop or seller identifiers. For each request, record the query time, the identifier you submitted, and the raw response. You can compare later snapshots, but create added-or-removed product records only after confirming a stable product identifier in the actual response.

This approach can help export teams organize the assortment of target shops and help data products feed shop catalogs into internal dashboards. The endpoint provides a list lookup; scheduled refreshes, historical storage, and change alerts belong to your application.

## Request parameters and example

The endpoint uses `POST` with a JSON body. The official documentation lists these optional string fields: `region`, `shop_id`, `seller_id`, and `cursor`. The `X-Bodapi-Key` header is required. Check the endpoint Playground schema for supported field combinations and pagination behavior.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-list" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"YOUR_REGION","seller_id":"YOUR_SELLER_ID"}'
```

Replace the placeholders with the target market and seller identifier. Store the API key in an environment variable or secrets manager.

## Verify response fields before building alerts

The official page confirms that this endpoint retrieves a shop's product list, but it does not publish a product-list response schema or a non-empty response example. This article does not assume the response contains a product ID, title, price, or stock field. Inspect the actual response in the [shop product list Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list) before designing snapshot comparisons or alerts.

For price monitoring, also verify whether the [product detail endpoint](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) returns the price field your workflow needs. Its public example currently shows only the general response envelope; use the response available to your account to confirm product fields.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For custom markets or shop-data workflows, use the [contact page](https://bodapi.com/contact) or WeChat ID `blackeyes0909`.
