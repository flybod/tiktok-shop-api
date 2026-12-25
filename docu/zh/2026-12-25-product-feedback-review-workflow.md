# 外贸选品时，如何把商品评论纳入反馈复核

外贸团队准备推荐或采购一款 TikTok Shop 商品时，除了产品资料，也可能需要把平台评论纳入内部复核。Bodapi 商品评论接口按时间顺序查询指定商品的评论，并支持 cursor 分页，可作为产品研究流程的一项输入。

## 从业务问题开始，而不是先假设字段

例如，销售团队收到客户对某款商品的追问，选品同事可以用已知商品 ID 和市场代码发起评论查询，再将响应交给产品人员查看。这样，团队能把评论数据纳入商品评估任务；如果账户实际响应包含所需的评论内容，团队再按自己的流程进行人工审核。

官方公开示例只展示 `{ "code": 0, "data": {} }`，没有列出评论记录的字段。上线前请在[商品评论接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)检查账户实际返回，再决定如何使用这些数据。

## 请求商品评论

接口使用 `POST`。请求头需要 `X-Bodapi-Key`。请求体中的 `region` 和 `product_id` 为必填字符串。文档列出的市场代码为 `TH`、`VN`、`ID`、`SG`、`MY` 和 `PH`。可选整数 `cursor` 默认从 `1` 开始。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"VN","product_id":"PRODUCT_ID_FROM_TEAM_CATALOG"}'
```

示例中的商品 ID 是占位符。后续分页按 Playground 当前指引传入 cursor。API Key 请保存在环境变量或密钥管理服务中。

了解 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data)。需要把评论数据接入选品或客户反馈流程，可通过[联系页面](https://bodapi.com/contact)沟通定制方案。
