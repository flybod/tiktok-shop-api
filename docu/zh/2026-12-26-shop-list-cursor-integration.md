# 技术接入店铺商品列表：先确认游标，再推进同步

把 TikTok Shop 店铺商品列表接入数据系统时，分页状态应由接口实际返回和 Playground 指引决定。Bodapi 店铺商品列表接口提供可选字符串参数 `cursor`，可作为分批查询流程的请求参数。

## 构造首个请求

接口使用 `POST`，请求头必须包含 `X-Bodapi-Key`。官方 Schema 列出的请求体字段为可选字符串：`region`、`shop_id`、`seller_id` 和 `cursor`。下面的示例用店铺 ID 发起查询：

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-list" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"VN","shop_id":"YOUR_SHOP_ID"}'
```

示例中的店铺 ID 是占位符。请根据目标店铺和接口 Playground 中确认的字段组合调整请求。API Key 应放在环境变量或密钥管理服务中。

## 让分页逻辑跟随实际响应

官方页面把 `cursor` 描述为分页游标，但没有公布非空响应示例或分页响应 Schema。集成时可先保存原始响应和本次请求参数，再通过[店铺商品列表接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-list)确认下一页游标如何提供、何时结束分页。确认响应结构前，不要在代码中假设游标字段名或商品字段名。

检查 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解服务。需要定制店铺目录同步或数据接入方案，可通过[联系页面](https://bodapi.com/contact)沟通。
