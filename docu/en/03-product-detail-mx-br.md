# TikTok Shop product details for Mexico and Brazil

Building a product research or commerce data product for Latin America? Bodapi offers a dedicated TikTok Shop App Product Detail v1 endpoint for Mexico (`MX`) and Brazil (`BR`). Your application can request product details using a market code and product ID.

## When to use it

Use this endpoint to look up known product IDs or as part of a cross-border product research, market analysis, or catalog workflow. Passing the target market explicitly lets one integration pattern support both MX and BR.

## Request parameters

- `region`: required string, default `MX`; documented values are `MX` and `BR`.
- `product_id`: required string containing the TikTok Shop product ID.
- Required header: `X-Bodapi-Key`.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info-v1" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"BR","product_id":"YOUR_PRODUCT_ID"}'
```

Use a product ID for the selected market and manage the API key in your Bodapi console.

## What data can you retrieve?

The endpoint is documented for TikTok Shop App product details in MX and BR. Its public success example shows `{ "code": 0, "data": {} }`, but does not define the product attributes inside `data`. Inspect the response in the [endpoint Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) before mapping fields into downstream systems.

## Get started

Visit the [MX and BR product detail endpoint](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) to review its parameters and test the Playground. For additional Latin American markets or a tailored data workflow, [contact Bodapi](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Continue with [Southeast Asia product details](01-product-detail-sea.md) and [product search](04-product-search.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
