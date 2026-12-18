# 获取 TikTok Shop 店铺商品列表

需要围绕一个店铺查看其商品目录？Bodapi 店铺商品列表接口面向 TikTok Shop App 店铺商品数据，接受灵活 JSON 参数，适合接入店铺研究、商品目录同步和店铺监控工作流。

## 适用场景

当你的应用已知店铺或卖家标识，并希望请求该店铺的商品列表时，可使用此接口。你可以把返回内容接入内部目录，或与店铺信息接口组合，形成“店铺信息 + 店铺商品”的分析流程。

## 请求参数

官方文档将请求体描述为灵活 JSON 参数。当前公开 Schema 中列出的字段均为可选字符串：

- `region`：地区代码。
- `shop_id`：店铺 ID。
- `seller_id`：卖家 ID。
- `cursor`：分页游标。
- 请求头：必填 `X-Bodapi-Key`。

字段是否需要组合、分页游标格式和默认值请以接口 Playground 当前显示的 Schema 为准。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-list" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","shop_id":"YOUR_SHOP_ID","cursor":"YOUR_CURSOR"}'
```

请按官方 Schema 提供该接口支持的字段；示例中的占位值需要替换成目标店铺的实际标识。

## 能获取哪些字段？

官方说明确认该接口用于获取某个店铺的商品列表，但公开页面没有展示非空 JSON 响应示例或商品列表字段 Schema。因此，具体商品字段及分页返回格式需在[接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list)确认。拿到实际响应后，再映射到你的目录、同步任务或数据仓库。

## 开始接入

查看[店铺商品列表接口文档](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list)，了解最新请求 Schema。若要定制店铺商品采集流程或扩展字段，可[联系 Bodapi](https://bodapi.com/contact)。


## 相关 TikTok Shop API 文档

相关接口：店铺信息](06-shop-info.md) · [商品详情（东南亚）](01-product-detail-sea.md) · [商品搜索](04-product-search.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[店铺信息](06-shop-info.md) · [商品详情](01-product-detail-sea.md) · [商品搜索](04-product-search.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
