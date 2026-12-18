# 用关键词发现 TikTok Shop 商品

寻找新商品时，逐个猜测商品 ID 并不高效。Bodapi 商品搜索接口支持按关键词检索 TikTok Shop App 商品，并默认包含 Mall 店铺筛选。把搜索接入选品和市场研究流程，可以先发现商品，再用商品详情接口深入查询。

## 适用场景

该接口适合按本地化关键词发现候选商品、建立研究清单或为后续详情查询生成商品 ID。搜索结果可作为工作流的上游输入，再交给商品详情接口或店铺接口处理。

## 请求参数

- `region`：必填字符串，默认 `TH`；可选 `TH`、`SG`、`PH`、`ID`、`MY`、`VN`。
- `keyword`：必填字符串，搜索关键词。
- `cursor`：可选字符串，默认 `"0"`，用于分页。
- 请求头：必填 `X-Bodapi-Key`。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-search" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","keyword":"wireless earbuds","cursor":"0"}'
```

搜索词应与目标市场和用户语言相匹配。翻页时按 Playground 或响应说明传入后续 cursor。

## 能获取哪些字段？

官方说明确认接口返回按关键词检索的商品结果，并默认进行 Mall 店铺筛选。公开成功响应示例仅列出 `{ "code": 0, "data": {} }`，没有公开搜索结果的具体属性或字段名。请在[官方搜索接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search)测试关键词和市场，并根据账户实际响应决定如何解析结果。

## 组合其他接口

搜索适合发现候选商品，商品详情接口适合围绕商品 ID 查询详情。将两者串联，可建立从关键词发现到商品数据采集的应用流程。

开始测试请访问[商品搜索文档](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search)。需要自定义搜索需求或新增市场，请[联系 Bodapi](https://bodapi.com/contact)。


## 相关 TikTok Shop API 文档

相关接口：商品详情（东南亚）](01-product-detail-sea.md) · [商品评论](02-product-comments.md) · [店铺商品列表](05-shop-product-list.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[商品详情](01-product-detail-sea.md) · [商品评论](02-product-comments.md) · [店铺商品列表](05-shop-product-list.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
