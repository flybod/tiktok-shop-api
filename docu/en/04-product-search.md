# Discover TikTok Shop products with keyword search

Finding products by guessing IDs is not an efficient discovery workflow. Bodapi's product search endpoint searches TikTok Shop App products by keyword and applies default Mall shop filtering. Add it to a product research workflow to discover listings first, then look up selected products with the detail endpoint.

## When to use it

Use keyword search to find candidate products in a local market, build research lists, or discover product IDs for subsequent detail requests. Search results can feed into the product detail or shop endpoints as the next step in your pipeline.

## Request parameters

- `region`: required string, default `TH`; documented values are `TH`, `SG`, `PH`, `ID`, `MY`, and `VN`.
- `keyword`: required string containing the search term.
- `cursor`: optional string for pagination, default `"0"`.
- Required header: `X-Bodapi-Key`.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-search" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","keyword":"wireless earbuds","cursor":"0"}'
```

Use a keyword suited to the target market and language. For the next page, follow the cursor guidance in the Playground or response.

## What data can you retrieve?

The endpoint is documented to return products matching a keyword, with default Mall shop filtering. The public success example only shows `{ "code": 0, "data": {} }`; it does not publish the individual search-result properties or field names. Test your target terms and market in the [official search Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search), then map the response actually available to your account.

## Combine it with product details

Search is useful for discovery; the product detail endpoint is designed for follow-up lookups by product ID. Together they form a workflow from keyword discovery to product data retrieval.

Start with the [product search documentation](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search). For tailored search requirements or additional markets, [contact Bodapi](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Continue with [product details](01-product-detail-sea.md), [product comments](02-product-comments.md), and [shop product lists](05-shop-product-list.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
