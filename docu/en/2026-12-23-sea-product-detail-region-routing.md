# Route Southeast Asia product detail requests by market

When a data system handles multiple TikTok Shop markets, send the market together with the product ID. Bodapi's Southeast Asia product detail endpoint uses `region` and `product_id` to request product details, so it can fit into an existing product task queue or regional data service.

## Validate market codes against the endpoint schema

The endpoint uses `POST`. The `X-Bodapi-Key` header is required, as are the string body fields `region` and `product_id`. The product detail parameter enum lists `SG`, `ID`, `MY`, `VN`, `TH`, and `PH`.

The API overview names `SG`, `TH`, `ID`, `MY`, and `VN` as its primary markets, while this endpoint's parameter enum also lists `PH`. A client can manage its region options from the endpoint schema and test the target market in the Playground before rollout.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"PH","product_id":"YOUR_PH_PRODUCT_ID"}'
```

This example uses `PH` from the parameter enum. Replace the placeholder with a product ID for the target market, and keep the API key in an environment variable or secrets manager.

## Start the data model from the live response

The official success example is `{ "code": 0, "data": {} }`. The public page does not list the product fields inside `data`. You can retain the raw JSON first, then map fields actually returned to your account in the [product detail Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info).

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For custom region routing or product-data integration, use the [contact page](https://bodapi.com/contact).
