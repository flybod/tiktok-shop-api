# TikTok Shop API – Product Data, Search, Reviews & Shop Information

[中文](#中文) | [English](#english)

> **需要获取 TikTok Shop 商品详情？** 使用商品详情接口按商品 ID 查询 TikTok Shop App 商品数据。服务还提供商品搜索、商品评论、店铺商品列表和店铺信息接口，帮助团队把商品与店铺数据接入自己的应用和工作流。
>
> **Need TikTok Shop product details?** Retrieve TikTok Shop App product data by product ID. The API also provides product search, product comments, shop product lists, and shop information for your applications and workflows.

**产品页 / Product:** [TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) · **套餐 / Plans:** [查看套餐与价格 / View plans](https://bodapi.com/apis/tiktok-app-data/plans) · **需求定制 / Custom requests:** [联系 Bodapi / Contact Bodapi](https://bodapi.com/contact)

---

## 中文

Bodapi 提供面向开发者的 **TikTok Shop API**，用于查询 TikTok Shop App 商品数据、搜索商品、获取商品评论及店铺信息。本文档覆盖 TikTok Shop product API、product search API、product details API、product reviews API 和 shop data API 的接口入口与 REST 调用方式。

**快速入口：** [API 文档](https://bodapi.com/apis/tiktok-app-data) · [套餐与价格](https://bodapi.com/apis/tiktok-app-data/plans) · [联系定制](https://bodapi.com/contact)


### 用 API 获取 TikTok Shop 商品详情

TikTok Shop 商品详情是许多选品、竞品分析、商品监控和电商数据应用的基础。Bodapi TikTok App Data API 提供面向 TikTok Shop App 数据的 REST 接口，开发者可通过商品 ID 获取商品详情，并按需组合商品搜索、评论和店铺数据接口。

商品详情接口是本产品的重点能力：将商品 ID 与目标市场提交给接口，即可在自己的系统中发起商品数据查询。适用于搭建选品工具、商品目录、市场研究流程和内部数据看板。具体可返回的数据字段以接口实际响应为准。

### 产品能力

- **商品详情查询：** 根据商品 ID 获取 TikTok Shop App 商品详情。东南亚详情接口覆盖文档列出的 SG、TH、ID、MY、VN 等市场；墨西哥和巴西另有 v1 接口。
- **商品评论采集：** 获取按时间排序的商品评论，并通过 cursor 分页继续读取。
- **商品关键词搜索：** 按关键词搜索商品，接口默认包含 Mall 店铺筛选。
- **店铺商品列表：** 获取指定店铺的商品列表。
- **店铺信息查询：** 根据店铺或卖家标识查询店铺信息。
- **REST 接入：** 使用 POST 请求、JSON 请求体和 `X-Bodapi-Key` 请求头完成调用。

### 接口目录

所有接口均为 `POST`。以下路径是 Bodapi 文档中展示的接口路径；完整 API 域名请以控制台或官方接口文档为准。

| 接口 | 路径 | 主要用途 |
|---|---|---|
| [商品详情（东南亚）](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) | `/api/tiktok-app-data/v1/tiktok-app-product-info` | 按商品 ID 查询商品详情；region 文档枚举包括 SG、TH、ID、MY、VN、PH |
| [商品评论（时间排序）](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) | `/api/tiktok-app-data/v1/tiktok-app-product-comment` | 按时间获取商品评论，支持 cursor 分页 |
| [商品详情 v1（墨西哥、巴西）](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) | `/api/tiktok-app-data/v1/tiktok-app-product-info-v1` | 获取 MX、BR 市场的 TikTok Shop App 商品详情 |
| [商品搜索（Mall 筛选）](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search) | `/api/tiktok-app-data/v1/tiktok-app-product-search` | 按关键词搜索商品，默认进行 Mall 店铺筛选 |
| [店铺商品列表](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list) | `/api/tiktok-app-data/v1/tiktok-app-shop-list` | 获取店铺商品列表，接受灵活的 JSON 参数 |
| [店铺信息](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info) | `/api/tiktok-app-data/v1/tiktok-app-shop-info` | 查询店铺元数据和详情 |

### 接口推广文章

按语言查看每个接口的推广文章、使用示例与字段说明：[中文文章索引](docu/README.md#中文文章) · [English article index](docu/README.md#english-articles)。

### 重点接口：商品详情（东南亚）

**用途：** 根据 TikTok Shop 商品 ID 获取商品详情。适合需要围绕已知商品建立查询、分析或监控流程的应用。

- **方法：** `POST`
- **路径：** `/api/tiktok-app-data/v1/tiktok-app-product-info`
- **请求头：** `X-Bodapi-Key`、`Content-Type: application/json`
- **请求参数：** `region`（必填，文档默认值为 `SG`）；`product_id`（必填，TikTok Shop 商品 ID）
- **region 枚举：** `SG`、`TH`、`ID`、`MY`、`VN`、`PH`
- **官方说明：** [Get App Product Detail (SEA)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info)

```bash
curl -X POST "https://<API_BASE_URL>/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "region": "TH",
    "product_id": "YOUR_PRODUCT_ID"
  }'
```

请将 `<API_BASE_URL>` 替换为 Bodapi 控制台或官方文档提供的 API 域名，并在控制台创建 API Key。不要把真实 API Key 提交到公开代码仓库。

**成功响应示例：**

```json
{
  "code": 0,
  "data": {}
}
```

实际字段以接口返回的 `data` 为准。可在官方接口页面使用 Playground 查看请求参数并测试响应。

### 其他接口说明

#### 1. 商品评论（时间排序）

获取 TikTok Shop App 商品评论，支持 cursor 分页。

- **方法与路径：** `POST /api/tiktok-app-data/v1/tiktok-app-product-comment`
- **必填参数：** `region`、`product_id`
- **可选参数：** `cursor`，整数，默认 `1`
- **region：** `TH`、`VN`、`ID`、`SG`、`MY`、`PH`
- **接口文档：** [Get App Product Comments (Time Sorted)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)

#### 2. 商品详情 v1（墨西哥、巴西）

为墨西哥（`MX`）和巴西（`BR`）市场提供 TikTok Shop App 商品详情查询。

- **方法与路径：** `POST /api/tiktok-app-data/v1/tiktok-app-product-info-v1`
- **请求格式：** `application/json`
- **参数：** 请参照接口页面的最新请求 Schema。
- **接口文档：** [Get App Product Detail v1 (MX & BR)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1)

#### 3. 商品关键词搜索（Mall 筛选）

按关键词搜索 TikTok Shop App 商品，默认进行 Mall 店铺筛选，并支持 cursor 分页。

- **方法与路径：** `POST /api/tiktok-app-data/v1/tiktok-app-product-search`
- **必填参数：** `region`、`keyword`
- **可选参数：** `cursor`，字符串，默认 `"0"`
- **region：** `TH`、`SG`、`PH`、`ID`、`MY`、`VN`
- **接口文档：** [Search App Products (Mall Filtered)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search)

```json
{
  "region": "TH",
  "keyword": "商品关键词",
  "cursor": "0"
}
```

#### 4. 店铺商品列表

获取 TikTok Shop App 店铺的商品列表。该接口接受灵活的 JSON 参数，具体字段请查看官方接口 Schema。

- **方法与路径：** `POST /api/tiktok-app-data/v1/tiktok-app-shop-list`
- **请求格式：** `application/json`
- **接口文档：** [Get App Shop Product List](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list)

#### 5. 店铺信息

获取 TikTok Shop App 店铺元数据和详情。文档列出的查询字段为可选项。

- **方法与路径：** `POST /api/tiktok-app-data/v1/tiktok-app-shop-info`
- **可选参数：** `region`、`shop_id`、`seller_id`
- **接口文档：** [Get App Shop Info](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info)

### 开始使用

1. 打开 [TikTok App Data API 产品页](https://bodapi.com/apis/tiktok-app-data) 查看接口和说明。
2. 在 [套餐页面](https://bodapi.com/apis/tiktok-app-data/plans) 查看套餐。当前页面列出的 Trial 为 31 天、10 credits，可使用全部接口。
3. 在 Bodapi 控制台创建 API Key。
4. 打开目标接口文档，在 Playground 测试请求，再将请求接入你的应用。

每个接口的计费以套餐页面和账户控制台显示为准。文档页面目前列出免费试用方案，套餐内容可能随 Bodapi 更新。

### 需求定制与合作

需要新增市场、接口字段、采集流程或与现有系统集成？Bodapi 可沟通 TikTok Shop 数据相关的定制需求。请通过[联系页面](https://bodapi.com/contact)说明目标市场、所需数据和使用场景，我们会进一步评估方案。

也可以通过微信联系：**微信 ID：`blackeyes0909`**。

**产品入口：** [https://bodapi.com/apis/tiktok-app-data](https://bodapi.com/apis/tiktok-app-data)

---

## English

Bodapi provides a developer-focused **TikTok Shop API** for retrieving TikTok Shop App product data, searching products by keyword, accessing product comments, and looking up shop information. This guide covers the available product details API, product search API, product reviews API, and shop data endpoints, with REST request examples to help developers integrate TikTok Shop data into their applications.

**Quick links:** [API documentation](https://bodapi.com/apis/tiktok-app-data) · [Plans and pricing](https://bodapi.com/apis/tiktok-app-data/plans) · [Custom integrations](https://bodapi.com/contact)


### Retrieve TikTok Shop product details with an API

Product details are a common foundation for product discovery, competitor analysis, catalog tools, and e-commerce data workflows. Bodapi TikTok App Data API provides REST endpoints for TikTok Shop App data. Retrieve product details by product ID, then combine them with product search, comments, or shop data as needed.

The product detail endpoint is the main capability highlighted here. Submit a product ID and target market to query product data from your application. It can support product research tools, product catalogs, market analysis workflows, and internal dashboards. The returned fields depend on the endpoint response.

### Product capabilities

- **Product details:** Retrieve TikTok Shop App product details by product ID. The Southeast Asia detail endpoint documents markets including SG, TH, ID, MY, VN, and PH. A separate v1 endpoint serves Mexico and Brazil.
- **Product comments:** Retrieve time-sorted product comments and continue through cursor pagination.
- **Keyword product search:** Search products by keyword with default Mall shop filtering.
- **Shop product lists:** Retrieve product listings for a shop.
- **Shop information:** Query shop details by shop or seller identifier.
- **REST integration:** Make POST requests with a JSON body and an `X-Bodapi-Key` header.

### Endpoint directory

All endpoints use `POST`. The paths below are shown in Bodapi's documentation. Use the API host provided in your console or the official endpoint documentation.

| Endpoint | Path | Purpose |
|---|---|---|
| [Product detail (Southeast Asia)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) | `/api/tiktok-app-data/v1/tiktok-app-product-info` | Retrieve product details by product ID; documented region enum includes SG, TH, ID, MY, VN, and PH |
| [Product comments (time-sorted)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment) | `/api/tiktok-app-data/v1/tiktok-app-product-comment` | Retrieve time-sorted product comments with cursor pagination |
| [Product detail v1 (Mexico and Brazil)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) | `/api/tiktok-app-data/v1/tiktok-app-product-info-v1` | Retrieve TikTok Shop App product details for MX and BR |
| [Product search (Mall-filtered)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search) | `/api/tiktok-app-data/v1/tiktok-app-product-search` | Search products by keyword with default Mall shop filtering |
| [Shop product list](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list) | `/api/tiktok-app-data/v1/tiktok-app-shop-list` | Retrieve a shop's product list using flexible JSON parameters |
| [Shop information](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info) | `/api/tiktok-app-data/v1/tiktok-app-shop-info` | Retrieve shop metadata and details |

### API articles

Browse one article per endpoint, with usage examples and field notes: [English article index](docu/README.md#english-articles).

### Featured endpoint: product detail (Southeast Asia)

**Purpose:** Retrieve TikTok Shop product details by product ID. Use it to build query, analysis, or monitoring workflows around known products.

- **Method:** `POST`
- **Path:** `/api/tiktok-app-data/v1/tiktok-app-product-info`
- **Headers:** `X-Bodapi-Key` and `Content-Type: application/json`
- **Parameters:** `region` (required; documented default: `SG`) and `product_id` (required; TikTok Shop product ID)
- **Region values:** `SG`, `TH`, `ID`, `MY`, `VN`, `PH`
- **Documentation:** [Get App Product Detail (SEA)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info)

```bash
curl -X POST "https://<API_BASE_URL>/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "region": "TH",
    "product_id": "YOUR_PRODUCT_ID"
  }'
```

Replace `<API_BASE_URL>` with the API host provided by the Bodapi console or official documentation. Create an API key in your console. Do not commit a real API key to a public repository.

**Example success response:**

```json
{
  "code": 0,
  "data": {}
}
```

The actual fields are returned in `data`. Use the endpoint Playground to inspect request parameters and test a live response.

### Other endpoint details

#### 1. Product comments (time-sorted)

Retrieve TikTok Shop App product comments with cursor pagination.

- **Method and path:** `POST /api/tiktok-app-data/v1/tiktok-app-product-comment`
- **Required parameters:** `region`, `product_id`
- **Optional parameter:** `cursor`, integer, defaults to `1`
- **Regions:** `TH`, `VN`, `ID`, `SG`, `MY`, `PH`
- **Documentation:** [Get App Product Comments (Time Sorted)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)

#### 2. Product detail v1 (Mexico and Brazil)

Retrieve TikTok Shop App product details for Mexico (`MX`) and Brazil (`BR`).

- **Method and path:** `POST /api/tiktok-app-data/v1/tiktok-app-product-info-v1`
- **Request format:** `application/json`
- **Parameters:** Refer to the current request schema on the endpoint page.
- **Documentation:** [Get App Product Detail v1 (MX & BR)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1)

#### 3. Keyword product search (Mall-filtered)

Search TikTok Shop App products by keyword. The endpoint applies default Mall shop filtering and supports cursor pagination.

- **Method and path:** `POST /api/tiktok-app-data/v1/tiktok-app-product-search`
- **Required parameters:** `region`, `keyword`
- **Optional parameter:** `cursor`, string, defaults to `"0"`
- **Regions:** `TH`, `SG`, `PH`, `ID`, `MY`, `VN`
- **Documentation:** [Search App Products (Mall Filtered)](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search)

```json
{
  "region": "TH",
  "keyword": "product keyword",
  "cursor": "0"
}
```

#### 4. Shop product list

Retrieve the TikTok Shop App product list for a shop. This endpoint accepts flexible JSON parameters; see the official schema for the supported fields.

- **Method and path:** `POST /api/tiktok-app-data/v1/tiktok-app-shop-list`
- **Request format:** `application/json`
- **Documentation:** [Get App Shop Product List](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list)

#### 5. Shop information

Retrieve TikTok Shop App shop metadata and details. The documented lookup fields are optional.

- **Method and path:** `POST /api/tiktok-app-data/v1/tiktok-app-shop-info`
- **Optional parameters:** `region`, `shop_id`, `seller_id`
- **Documentation:** [Get App Shop Info](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info)

### Get started

1. Visit the [TikTok App Data API product page](https://bodapi.com/apis/tiktok-app-data) to review the endpoints.
2. Check the [plans page](https://bodapi.com/apis/tiktok-app-data/plans). The listed Trial plan currently provides 31 days, 10 credits, and access to all endpoints.
3. Create an API key in the Bodapi console.
4. Test a request in the endpoint Playground, then integrate it into your application.

Endpoint usage is charged according to the plan and account console. The plans page currently lists a free trial; plan details may change as Bodapi updates its offerings.

### Custom requirements and integrations

Need another market, additional fields, a data workflow, or integration with an existing system? Contact Bodapi to discuss custom TikTok Shop data requirements. Share your target market, required data, and use case through the [contact page](https://bodapi.com/contact) so the team can assess a suitable approach.

You can also reach us on WeChat: **WeChat ID: `blackeyes0909`**.

**Product page:** [https://bodapi.com/apis/tiktok-app-data](https://bodapi.com/apis/tiktok-app-data)

---

*This repository is an informational integration guide for Bodapi's TikTok App Data API. TikTok is a trademark of its respective owner; this project is not affiliated with or endorsed by TikTok.*


## FAQ

### Does this repository provide an official TikTok API?
No. This repository documents Bodapi's TikTok App Data API. It is not an official TikTok SDK, and it is not affiliated with or endorsed by TikTok.

### What data can I retrieve with the TikTok Shop API?
The documented endpoints cover product details, keyword product search, product comments, shop product lists, and shop information. Available response fields depend on each endpoint's live response schema.

### Can I search TikTok Shop products by keyword?
Yes. Use the product search endpoint and provide the required `region` and `keyword` parameters. See the [product search documentation](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search).

### How do I retrieve TikTok Shop product details?
Use the product detail endpoint with a target region and product ID. See the [Southeast Asia product detail API](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) or the [Mexico and Brazil endpoint](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1).

### Which markets are documented?
The Southeast Asia product detail and search documentation lists SG, TH, ID, MY, VN, and PH. A separate product detail endpoint is documented for Mexico (MX) and Brazil (BR). Check each endpoint's current schema for its exact region support.

### How do I authenticate API requests?
The examples use the `X-Bodapi-Key` request header. Create and manage your API key in the Bodapi console. Never publish a real API key in source code or commit it to Git.

### Where can I see pricing or request a custom integration?
Visit the [Bodapi TikTok App Data API plans](https://bodapi.com/apis/tiktok-app-data/plans) for current plan details, or [contact Bodapi](https://bodapi.com/contact) to discuss custom data requirements.


## Developer tutorials and code examples

Build practical workflows with the API guides and starter examples in this repository:

- [Build a TikTok Shop product research workflow](guides/tiktok-shop-product-research.md)
- [Monitor TikTok Shop products with an API](guides/tiktok-shop-product-monitoring.md)
- [Collect TikTok Shop product comments](guides/tiktok-shop-comments-workflow.md)
- [Python product search example](examples/python/product_search.py)
- [Node.js product search example](examples/nodejs/product-search.mjs)
- [All endpoint guides](docu/README.md)

These tutorials use documented endpoints and request parameters. Confirm response fields and pagination behavior in the live Bodapi Playground before implementing application-specific data models.
