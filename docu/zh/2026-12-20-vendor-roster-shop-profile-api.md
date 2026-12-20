# 用店铺信息 API 把供应商名单接入数据系统

外贸团队常把供应商或竞品店铺保存在 CRM、表格或内部数据仓库。若名单里有 TikTok Shop 的店铺 ID 或卖家 ID，可以用 Bodapi 店铺信息接口查询店铺详情，再把返回内容纳入你的店铺研究流程。

## 先从已有标识发起查询

店铺信息接口采用 `POST`，请求头必须包含 `X-Bodapi-Key`。官方 Schema 列出三个可选字符串参数：`region`、`shop_id` 和 `seller_id`。根据名单已有的标识构造 JSON 请求，并在接口 Playground 确认参数组合。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-shop-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"YOUR_REGION_CODE","seller_id":"YOUR_SELLER_ID"}'
```

示例中的市场和卖家标识是占位符。将 API Key 放在环境变量或密钥管理服务中，不要写入代码仓库。

## 把查询接进供应商研究流程

应用可以从 CRM 读取一条供应商记录，使用其中已有的店铺或卖家标识调用接口，再保存查询时间、请求标识和原始响应，供后续团队复核。你可以按项目需要把确认过的响应字段映射到内部档案；定期刷新、历史留存和提醒由你的系统安排。

官方产品页将该接口描述为店铺元数据与详情查询。但公开页面没有列出响应 JSON 字段，也没有提供具体响应样例。请在[店铺信息接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-shop-info)查看账户实际响应，再决定内部字段映射。接口文档列出 HTTP 200、401、402、403、422、423、429 和 502 状态码；各状态的处理方式应按页面说明和你的客户端策略配置。

查看 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解接口服务。需要定制店铺数据接入或监控流程，可通过[联系页面](https://bodapi.com/contact)沟通。
