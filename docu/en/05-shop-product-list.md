# Retrieve a TikTok Shop seller's product list

Need to inspect the product catalog associated with a shop? Bodapi's shop product list endpoint is designed for TikTok Shop App shop listings and accepts flexible JSON parameters. It can support shop research, catalog synchronization, and shop monitoring workflows.

## When to use it

Use this endpoint when your application has a shop or seller identifier and needs to request that shop's product list. Feed the response into an internal catalog, or combine this endpoint with shop information to build a shop profile and product analysis workflow.

## Request parameters

The official documentation describes a flexible JSON request body. The currently published schema lists these optional string fields:

- `region`: region code.
- `shop_id`: shop ID.
- `seller_id`: seller ID.
- `cursor`: pagination cursor.
- Required header: `X-Bodapi-Key`.

Check the current endpoint Playground schema for required field combinations, cursor format, and defaults.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-list" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","shop_id":"YOUR_SHOP_ID","cursor":"YOUR_CURSOR"}'
```

Pass fields supported by the current official schema and replace the placeholders with the target shop's identifiers.

## What data can you retrieve?

The endpoint is documented to retrieve a shop's product list, but the public page does not show a non-empty JSON response example or a product-list response schema. Confirm the product fields and pagination format in the [endpoint Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list). Then map the actual response into your catalog, synchronization job, or data warehouse.

## Get started

Review the [shop product list documentation](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list) for the current request schema. For a tailored shop catalog workflow or additional fields, [contact Bodapi](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Continue with [shop information](06-shop-info.md), [product details](01-product-detail-sea.md), and [product search](04-product-search.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
