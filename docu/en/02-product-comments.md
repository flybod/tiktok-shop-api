# Collect TikTok Shop product comments in time order

Product comments help teams understand feedback and follow conversations around a listing. Bodapi's product comments endpoint retrieves TikTok Shop App comments in time order and supports cursor pagination, making it suitable for recurring research and product monitoring workflows.

## When to use it

Specify a product ID and market, then read the comments through paginated requests. The documented cursor starts at `1`; follow the endpoint Playground and response guidance when requesting subsequent pages. For multi-product workflows, associate each request's product ID and region with the corresponding listing in your own catalog.

## Request parameters

- `region`: required string, default `TH`; documented values are `TH`, `VN`, `ID`, `SG`, `MY`, and `PH`.
- `product_id`: required string containing the TikTok Shop product ID.
- `cursor`: optional integer used for pagination, default `1`.
- Required header: `X-Bodapi-Key`.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","product_id":"YOUR_PRODUCT_ID","cursor":1}'
```

For subsequent requests, follow the pagination instructions shown in the current endpoint Playground.

## What data can you retrieve?

The endpoint is documented to return time-sorted product comments with pagination. The public response example only shows `{ "code": 0, "data": {} }`; it does not list the fields inside each comment record or specify field names for comment text, timestamps, or user attributes. Check the [official endpoint Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) for the response available to your account before designing a storage schema.

## Get started

Review the [product comments documentation](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) and test pagination in the Playground. For a custom collection workflow or integration with your analytics stack, [contact Bodapi](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Related guides: Product details](01-product-detail-sea.md) · [Product search](04-product-search.md) · [Mexico and Brazil details](03-product-detail-mx-br.md)

Browse the full [API documentation index](../README.md) or visit [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) for endpoint details, testing, and plan information.


## Related TikTok Shop API endpoints

Continue with [Southeast Asia product details](01-product-detail-sea.md), [product search](04-product-search.md), and [Mexico and Brazil product details](03-product-detail-mx-br.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
