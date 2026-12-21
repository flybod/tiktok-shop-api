# 用简单方式认识 TikTok Shop 商品评论 API

如果你正在比较 TikTok Shop 上的商品，除了看商品本身，也可能想把相关评论纳入研究。商品评论 API 就是一个按商品查询评论数据的接口。它支持按时间排序和 cursor 分页，方便应用分批读取结果。

## 一个外贸选品场景

团队可以先从商品目录中挑出一款准备研究的商品，再用它的商品 ID 发起评论查询。查询结果可交给团队作为商品研究流程的一部分。比如，分析人员可以将接口响应与内部产品记录关联，再按实际可见字段安排审核。

接口文档没有公开评论对象的具体字段。公开示例只显示 `{ "code": 0, "data": {} }`，没有说明是否包含评论文本或其他评论属性。先在[商品评论接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-comment)查看账户实际响应，再决定团队如何使用这些数据。

## 发起一次查询需要什么

接口使用 `POST`。请求头需要 `X-Bodapi-Key`。请求体需包含 `region` 和 `product_id`；`cursor` 是可选整数，默认从 `1` 开始。文档列出的地区代码为 `TH`、`VN`、`ID`、`SG`、`MY` 和 `PH`。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-comment" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"MY","product_id":"PRODUCT_ID_FROM_YOUR_CATALOG"}'
```

商品 ID 和市场代码应对应同一目标商品。翻页时，按 Playground 当前说明使用 cursor。把 API Key 放在环境变量或密钥管理工具中，不要写进代码仓库。

查看 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解服务。需要将评论数据接入现有研究或监测系统，可通过[联系页面](https://bodapi.com/contact)沟通定制需求。
