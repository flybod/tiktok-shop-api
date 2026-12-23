# 东南亚商品详情接口：把市场代码纳入请求路由

如果你的数据系统同时处理多个 TikTok Shop 市场，商品 ID 应与查询市场一起传给接口。Bodapi 东南亚商品详情接口通过 `region` 和 `product_id` 查询商品详情，适合接入已有的商品任务队列或区域化数据服务。

## 先按接口 Schema 校验市场代码

接口使用 `POST`。请求头必须包含 `X-Bodapi-Key`，请求体必须提供字符串 `region` 和 `product_id`。商品详情接口的参数枚举列出 `SG`、`ID`、`MY`、`VN`、`TH` 和 `PH`。

产品总览将主要市场描述为 `SG`、`TH`、`ID`、`MY` 和 `VN`，而该接口参数枚举还列出 `PH`。实现客户端时，可从接口 Schema 管理地区选项；上线前通过 Playground 测试目标市场。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"PH","product_id":"YOUR_PH_PRODUCT_ID"}'
```

示例使用参数枚举中的 `PH`。请将占位商品 ID 换成目标市场对应的 ID，并把 API Key 保存在环境变量或密钥管理服务中。

## 让数据模型从实际响应开始

官方成功响应示例为 `{ "code": 0, "data": {} }`。公开页面没有列出 `data` 内的商品字段。可先保存原始 JSON，再根据[商品详情接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info)中账户实际返回的字段建立应用映射。

查看 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解接口服务。需要定制地区路由或商品数据接入，可通过[联系页面](https://bodapi.com/contact)沟通。
