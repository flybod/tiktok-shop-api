# Use keyword search to screen products for a new category

When a foreign-trade team considers entering a new TikTok Shop category, it first needs listings for the business team to research. Bodapi's product search endpoint searches TikTok Shop App products by keyword and applies default Mall shop filtering, making it a candidate-discovery input for category research.

## Turn a market hypothesis into search tasks

For example, a team exploring home storage products in Singapore can prepare several search terms from its customer requests or product plans, then search each term. Record the target market and keyword for every task, and keep the raw response for review. The business team can select which products to investigate next based on the data actually returned.

This process makes category research easier to review and repeat. The endpoint returns keyword search results; the team's market assessment and candidate selection draw on its own business information.

## Request fields and example

The endpoint uses `POST` and requires the `X-Bodapi-Key` header. The request body must include string fields `region` and `keyword`. Documented market codes are `TH`, `SG`, `PH`, `ID`, `MY`, and `VN`. The optional string `cursor` defaults to `"0"` and is used for pagination.

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-search" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"SG","keyword":"home storage"}'
```

The search term is only an example of the request format. Replace it with terms that match your target market and research question. Keep the API key in an environment variable or secrets manager.

## Inspect the actual results in the Playground

The official page says the endpoint searches products by keyword and applies default Mall shop filtering. Its public success example shows only `{ "code": 0, "data": {} }`; it does not list specific search-result fields. Test your target market and keywords in the [product search Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search), then design internal screening around the response available to your account.

Explore the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data). For a tailored search or data integration workflow, use the [contact page](https://bodapi.com/contact).
