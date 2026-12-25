# Include product comments in a feedback review workflow

When a foreign-trade team prepares to recommend or source a TikTok Shop product, it may want to include platform comments in its internal review. Bodapi's product comments endpoint retrieves comments for a specified product in time order and supports cursor pagination, so it can serve as one input to product research.

## Start with a business question, not assumed fields

For example, after a sales team receives questions about a particular product, a merchandiser can query comments with the known product ID and market, then pass the response to the product team for review. This adds comment data to the product assessment task. If the account response contains the comment content the team needs, staff can review it through their own process.

The public example shows only `{ "code": 0, "data": {} }` and does not list fields for individual comment records. Check the actual response in the [product comments Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) before deciding how to use the data.

## Request comments for a product

The endpoint uses `POST` and requires the `X-Bodapi-Key` header. The request body requires string fields `region` and `product_id`. Documented market codes are `TH`, `VN`, `ID`, `SG`, `MY`, and `PH`. The optional integer `cursor` starts at `1` by default.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"VN","product_id":"PRODUCT_ID_FROM_TEAM_CATALOG"}'
```

The product ID is a placeholder. For subsequent pages, follow the current cursor instructions in the Playground. Store the API key in an environment variable or secrets manager.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). To connect comment data to a product-selection or customer-feedback workflow, use the [contact page](https://bodapi.com/contact) to discuss a tailored solution.
