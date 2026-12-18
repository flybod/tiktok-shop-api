# 按时间获取 TikTok Shop 商品评论

评论是理解商品反馈和追踪用户讨论的重要数据。Bodapi 的商品评论接口提供按时间排序的 TikTok Shop App 商品评论，并支持 cursor 分页，适合把评论拉取纳入周期性研究或商品监测流程。

## 适用场景

你可以先通过商品 ID 指定目标商品，再分批读取评论数据。`cursor` 从 `1` 开始，后续翻页时按接口返回与 Playground 指引继续请求。对于需要处理多个商品的系统，可将商品 ID 与目标市场作为任务输入，再将每个商品的评论结果关联回自己的商品目录。

## 请求参数

- `region`：必填字符串，默认 `TH`；可选 `TH`、`VN`、`ID`、`SG`、`MY`、`PH`。
- `product_id`：必填字符串，TikTok Shop 商品 ID。
- `cursor`：可选整数，默认 `1`，用于分页。
- 请求头：必填 `X-Bodapi-Key`。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","product_id":"YOUR_PRODUCT_ID","cursor":1}'
```

继续翻页时，按 Playground 中当前接口的分页说明传入下一次请求所需的 cursor。

## 能获取哪些字段？

接口公开说明确认返回按时间排序的商品评论，并提供分页查询。当前公开响应示例只展示 `{ "code": 0, "data": {} }`，没有列出评论对象内部字段，也没有说明评论文本、时间戳或用户属性等字段名。请在[官方接口文档](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)的 Playground 查看当前账户实际返回内容，再决定需要保存的字段。

## 开始接入

查看[商品评论接口说明](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)并在 Playground 测试分页。想把评论数据接入现有分析工具或定制采集流程？请[联系 Bodapi](https://bodapi.com/contact)。


## 相关 TikTok Shop API 文档

相关接口：商品详情（东南亚）](01-product-detail-sea.md) · [商品搜索](04-product-search.md) · [商品详情（墨西哥与巴西）](03-product-detail-mx-br.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[商品详情（东南亚）](01-product-detail-sea.md) · [商品搜索](04-product-search.md) · [墨西哥与巴西商品详情](03-product-detail-mx-br.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
