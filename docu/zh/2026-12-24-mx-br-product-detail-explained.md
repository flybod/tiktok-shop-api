# 已知商品编号后，怎么查询墨西哥和巴西商品详情？

如果团队已经找到一款 TikTok Shop 商品，并想把它交给内部系统进一步研究，可以用商品详情 API 按商品编号查询详情。Bodapi 提供面向墨西哥（`MX`）和巴西（`BR`）的商品详情接口。

## 一个业务场景

例如，外贸团队正在整理巴西市场的潜在商品清单，业务同事已提供其中一款商品的 TikTok Shop 商品 ID。系统可以把市场代码和商品 ID 一起提交给接口，再将返回结果交给团队查看。

这类查询适合接入商品研究或产品情报流程。它需要一款已知商品的 ID；返回的具体内容以接口实际响应为准。

## 请求里要提供什么

接口使用 `POST`。请求头需要 `X-Bodapi-Key`。请求体包含必填字符串 `region` 和 `product_id`。地区代码为 `MX` 或 `BR`，默认值是 `MX`。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info-v1" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"MX","product_id":"YOUR_MX_PRODUCT_ID"}'
```

示例中的商品 ID 是占位符。请换成目标市场对应的 ID，并把 API Key 保存在环境变量或密钥管理服务中。

## 公开示例展示什么

官方成功响应示例为 `{ "code": 0, "data": {} }`。公开页面没有列出 `data` 中的商品字段。你可以先在[墨西哥与巴西商品详情接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info-v1)查看实际响应，再确定它适合接入哪些内部流程。

查看 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解服务。需要定制地区或商品数据流程，可通过[联系页面](https://bodapi.com/contact)沟通。
