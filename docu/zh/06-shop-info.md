# 查询 TikTok Shop 店铺信息

店铺数据工作流通常需要先识别目标店铺，再关联店铺商品。Bodapi 店铺信息接口用于查询 TikTok Shop App 店铺详情，支持通过 `shop_id` 或 `seller_id` 提交灵活 JSON 请求，也可附带 `region`。

## 适用场景

此接口适合构建店铺资料查询、卖家信息关联或店铺商品研究流程。可以将店铺信息查询与店铺商品列表接口组合，让应用围绕同一店铺获取资料并继续读取商品列表。

## 请求参数

以下参数均为可选字符串：

- `region`：地区代码。
- `shop_id`：店铺 ID。
- `seller_id`：卖家 ID。
- 请求头：必填 `X-Bodapi-Key`。

根据你的业务场景，按官方 Schema 提供 `shop_id`、`seller_id` 等可用标识。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","shop_id":"YOUR_SHOP_ID"}'
```

也可以使用 `seller_id` 查询；支持字段和组合请以接口页面 Schema 为准。

## 能获取哪些字段？

官方描述确认接口返回店铺元数据和详情，但公开文档没有列出店铺响应的 JSON 字段，也没有展示响应样例。请通过[店铺信息接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info)核实实际返回字段，再按业务需要处理店铺资料。

## 开始接入

查看[店铺信息接口文档](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info)，并在 Playground 测试目标店铺。需要将店铺详情接入现有系统或定制查询流程？请[联系 Bodapi](https://bodapi.com/contact)。


## 相关 TikTok Shop API 文档

相关接口：店铺商品列表](05-shop-product-list.md) · [商品详情（东南亚）](01-product-detail-sea.md) · [商品搜索](04-product-search.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[店铺商品列表](05-shop-product-list.md) · [商品详情](01-product-detail-sea.md) · [商品搜索](04-product-search.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
