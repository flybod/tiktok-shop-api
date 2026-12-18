# Look up TikTok Shop information by shop or seller ID

Shop workflows often start by identifying a shop, then connecting it to its product listings. Bodapi's shop information endpoint retrieves TikTok Shop App shop details through a flexible JSON request. It accepts identifiers such as `shop_id` or `seller_id`, with an optional `region`.

## When to use it

Use this endpoint for shop profile lookups, seller-to-shop matching, or shop research. It can also be paired with the shop product list endpoint: look up shop information, then retrieve products associated with that shop.

## Request parameters

The documented fields are optional strings:

- `region`: region code.
- `shop_id`: shop ID.
- `seller_id`: seller ID.
- Required header: `X-Bodapi-Key`.

Provide the identifier supported by your use case and confirm valid combinations in the official schema.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","shop_id":"YOUR_SHOP_ID"}'
```

You can also query with `seller_id`. Refer to the endpoint schema for supported combinations.

## What data can you retrieve?

The official description confirms that the endpoint returns shop metadata and details. The public documentation does not list the JSON response fields or provide a response example. Check the [shop information Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info) to verify the fields returned to your account, then process the shop profile according to your use case.

## Get started

Review the [shop information documentation](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info) and test a target shop in the Playground. For integration with an existing system or a tailored lookup workflow, [contact Bodapi](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Continue with [shop product lists](05-shop-product-list.md), [product details](01-product-detail-sea.md), and [product search](04-product-search.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
