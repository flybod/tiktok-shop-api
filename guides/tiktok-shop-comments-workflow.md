# How to Collect TikTok Shop Product Comments with an API

Product comments can be a useful input to product research and feedback workflows. Bodapi's TikTok Shop App Product Comments endpoint documents time-sorted comments and cursor pagination.

## 1. Identify the product

Start with a known TikTok Shop product ID, or discover candidate listings with the [Product Search API](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search). Keep the target `region` with the product ID.

## 2. Request comments

Call the [Product Comments API](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) with the documented `region` and `product_id`. The optional `cursor` is an integer and defaults to `1` in the published guide. Follow the current Playground's pagination instructions for subsequent requests.

## 3. Validate the response schema

The public example shows the response envelope `{ "code": 0, "data": {} }`, but does not define the individual comment fields. Inspect a live response in the Playground before building a database schema or assuming fields such as comment text, timestamps, or user attributes.

## 4. Design a repeatable collection job

Store the market, product ID, request time, and pagination state with each collection run. Add a maximum page count and request timeout so a scheduled job cannot run indefinitely. Keep API credentials in a secrets manager or environment variable.

## 5. Use comments with product context

Combine comment collection with the [Product Detail API](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) to associate feedback with a product record. The exact join fields should be confirmed from live responses.

## Get started

Review the [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) and test the [Product Comments API](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment). For a tailored feedback data workflow, [contact Bodapi](https://bodapi.com/contact).
