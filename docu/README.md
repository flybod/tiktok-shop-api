# TikTok Shop API Documentation & Integration Guides

Developer guides and REST API references for Bodapi's TikTok Shop App Data API. Explore how to retrieve product details, search TikTok Shop products by keyword, collect product comments, and query shop product lists and shop information.

Use the language-specific guides below. Each article describes one endpoint, its documented parameters, a request example, and notes about the response. Always check the live Bodapi endpoint page for the latest schema and response fields.

## English TikTok Shop API guides

| Guide | What it covers |
|---|---|
| [TikTok Shop Product Detail API – Southeast Asia](en/01-product-detail-sea.md) | Retrieve product details by product ID across documented Southeast Asian markets |
| [TikTok Shop Product Comments API](en/02-product-comments.md) | Retrieve time-sorted product comments with cursor pagination |
| [TikTok Shop Product Detail API – Mexico and Brazil](en/03-product-detail-mx-br.md) | Product detail lookup for MX and BR |
| [TikTok Shop Product Search API](en/04-product-search.md) | Search products by keyword with default Mall shop filtering |
| [TikTok Shop Shop Product List API](en/05-shop-product-list.md) | Retrieve a shop's product list |
| [TikTok Shop Shop Information API](en/06-shop-info.md) | Query shop and seller information |

## 中文 TikTok Shop API 文档

| 文档 | 内容 |
|---|---|
| [TikTok Shop 东南亚商品详情 API](zh/01-product-detail-sea.md) | 根据商品 ID 查询文档列出的东南亚市场商品详情 |
| [TikTok Shop 商品评论 API](zh/02-product-comments.md) | 获取按时间排序的商品评论并使用 cursor 分页 |
| [TikTok Shop 墨西哥与巴西商品详情 API](zh/03-product-detail-mx-br.md) | 查询 MX 和 BR 市场商品详情 |
| [TikTok Shop 商品搜索 API](zh/04-product-search.md) | 按关键词搜索商品，默认 Mall 店铺筛选 |
| [TikTok Shop 店铺商品列表 API](zh/05-shop-product-list.md) | 获取指定店铺的商品列表 |
| [TikTok Shop 店铺信息 API](zh/06-shop-info.md) | 查询店铺和卖家信息 |

## 中文 API 应用文章

- [外贸团队如何监控 TikTok Shop 店铺商品目录](zh/2026-12-19-shop-assortment-monitoring.md)
- [用店铺信息 API 把供应商名单接入数据系统](zh/2026-12-20-vendor-roster-shop-profile-api.md)
- [用简单方式认识 TikTok Shop 商品评论 API](zh/2026-12-21-product-comments-plain-guide.md)
- [拓展新品类时，用关键词搜索建立候选商品清单](zh/2026-12-22-category-expansion-product-search.md)
- [东南亚商品详情接口：把市场代码纳入请求路由](zh/2026-12-23-sea-product-detail-region-routing.md)
- [已知商品编号后，怎么查询墨西哥和巴西商品详情？](zh/2026-12-24-mx-br-product-detail-explained.md)
- [外贸选品时，如何把商品评论纳入反馈复核](zh/2026-12-25-product-feedback-review-workflow.md)
- [技术接入店铺商品列表：先确认游标，再推进同步](zh/2026-12-26-shop-list-cursor-integration.md)

## English API application articles

- [Monitor TikTok Shop assortments at the shop level](en/2026-12-19-shop-assortment-monitoring.md)
- [Connect a vendor roster to TikTok Shop information](en/2026-12-20-vendor-roster-shop-profile-api.md)
- [A plain-language guide to the TikTok Shop product comments API](en/2026-12-21-product-comments-plain-guide.md)
- [Use keyword search to screen products for a new category](en/2026-12-22-category-expansion-product-search.md)
- [Route Southeast Asia product detail requests by market](en/2026-12-23-sea-product-detail-region-routing.md)
- [How to look up a known TikTok Shop product in Mexico or Brazil](en/2026-12-24-mx-br-product-detail-explained.md)
- [Include product comments in a feedback review workflow](en/2026-12-25-product-feedback-review-workflow.md)
- [Integrate shop product lists by validating cursor behavior](en/2026-12-26-shop-list-cursor-integration.md)

## Bodapi API resources

- [TikTok App Data API – endpoint overview](https://bodapi.com/apis/tiktok-app-data)
- [Plans and pricing](https://bodapi.com/apis/tiktok-app-data/plans)
- [Contact Bodapi for custom API requirements](https://bodapi.com/contact)

*This repository documents Bodapi's API service. It is not an official TikTok SDK and is not affiliated with or endorsed by TikTok.*

## Practical integration tutorials

- [How to Build a TikTok Shop Product Research Workflow with an API](../guides/tiktok-shop-product-research.md) — connect keyword discovery with product detail lookups.
- [How to Monitor TikTok Shop Products with a Product Data API](../guides/tiktok-shop-product-monitoring.md) — design a repeatable product monitoring pipeline.
- [How to Collect TikTok Shop Product Comments with an API](../guides/tiktok-shop-comments-workflow.md) — use the comments endpoint and cursor pagination.

## Developer code examples

- [Python product search example](../examples/python/product_search.py)
- [Node.js product search example](../examples/nodejs/product-search.mjs)
- [Example setup and credentials](../examples/README.md)
