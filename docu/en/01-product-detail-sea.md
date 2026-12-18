# Retrieve TikTok Shop product details across Southeast Asia

Product detail data is a core input for product research, competitor monitoring, and commerce dashboards. Bodapi's Southeast Asia TikTok Shop App product detail endpoint lets your application request details using a market code and product ID.

## When to use it

Use this endpoint when your workflow already has a product ID and needs to look up its product details for an internal catalog, research process, or monitoring job. It also fits into a discovery flow: find candidate products with product search, then request details for selected items.

The product overview highlights Singapore (SG), Thailand (TH), Indonesia (ID), Malaysia (MY), and Vietnam (VN). The endpoint parameter enum also lists the Philippines (PH). Test your target market in the endpoint Playground before integration.

## Request parameters

- `region`: required string, default `SG`; documented values are `SG`, `TH`, `ID`, `MY`, `VN`, and `PH`.
- `product_id`: required string containing the TikTok Shop product ID.
- Required header: `X-Bodapi-Key`.

## Example request

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","product_id":"YOUR_PRODUCT_ID"}'
```

Replace `YOUR_PRODUCT_ID` with the target product ID and keep the API key in an environment variable. Do not commit a key to a public repository.

## What data can you retrieve?

The endpoint is documented for product details. The public response example shows the envelope `{ "code": 0, "data": {} }`, but does not enumerate the business fields inside `data`. Use the [official endpoint Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) to inspect a live response before mapping fields into your data model.

## Get started

Review the [TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) and its [plans](https://bodapi.com/apis/tiktok-app-data/plans). For additional markets, fields, or a custom integration, contact Bodapi through its [contact page](https://bodapi.com/contact).


## Related TikTok Shop API endpoints

Related guides: Product search](04-product-search.md) · [Product comments](02-product-comments.md) · [Shop product list](05-shop-product-list.md) · [Shop information](06-shop-info.md)

Browse the full [API documentation index](../README.md) or visit [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) for endpoint details, testing, and plan information.


## Related TikTok Shop API endpoints

Continue with [product search](04-product-search.md), [product comments](02-product-comments.md), [shop product lists](05-shop-product-list.md), and [shop information](06-shop-info.md). Browse the [complete API guide index](../README.md) or visit the [Bodapi product page](https://bodapi.com/apis/tiktok-app-data).
