# 面向墨西哥与巴西市场的 TikTok Shop 商品详情 API

正在搭建拉美市场的商品研究或电商数据产品？Bodapi 提供独立的 TikTok Shop App 商品详情 v1 接口，面向墨西哥（MX）和巴西（BR），让应用可以按市场代码和商品 ID 请求商品详情。

## 适用场景

此接口适用于已知商品 ID 的详情查询，也可接入跨境选品、市场分析或商品目录工作流。将目标市场和商品 ID 作为请求参数，有助于让同一套应用流程覆盖 MX 与 BR 两个市场。

## 请求参数

- `region`：必填字符串，默认 `MX`；文档列出的值为 `MX`、`BR`。
- `product_id`：必填字符串，TikTok Shop 商品 ID。
- 请求头：必填 `X-Bodapi-Key`。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info-v1" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"BR","product_id":"YOUR_PRODUCT_ID"}'
```

请使用适用于目标市场的商品 ID，并在 Bodapi 控制台管理 API Key。

## 能获取哪些字段？

官方文档将该接口定义为 MX、BR 的商品详情查询。成功响应示例公开 `{ "code": 0, "data": {} }`，但没有说明 `data` 的具体商品属性。接入前请在[接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1) 检查响应字段，并以实际返回内容构建下游映射。

## 开始接入

访问[墨西哥与巴西商品详情接口页](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1)了解参数和试用 Playground。需要新增拉美市场或定制数据流程？请通过[联系页面](https://bodapi.com/contact)与 Bodapi 沟通。


## 相关 TikTok Shop API 文档

相关接口：商品详情（东南亚）](01-product-detail-sea.md) · [商品搜索](04-product-search.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[东南亚商品详情](01-product-detail-sea.md) · [商品搜索](04-product-search.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
