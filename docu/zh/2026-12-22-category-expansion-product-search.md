# 拓展新品类时，用关键词搜索建立候选商品清单

外贸团队评估是否进入 TikTok Shop 的一个新品类时，往往需要先找到可供业务人员研究的商品。Bodapi 商品搜索接口按关键词检索 TikTok Shop App 商品，并默认使用 Mall 店铺筛选，可作为新品类调研的候选发现入口。

## 把市场假设转成搜索任务

例如，团队计划研究新加坡的家居收纳类目，可以先从内部客户需求或产品规划中整理几组关键词，再逐词搜索。每条任务记录目标市场和关键词，保留原始响应供团队复核。业务人员根据接口实际返回的内容筛选下一步要研究的商品。

这种流程帮助团队把品类调研拆成可复查的搜索任务。接口按关键词返回商品搜索结果；具体市场评估和候选选择由团队结合自己的业务资料完成。

## 请求字段与示例

接口使用 `POST`，请求头需要 `X-Bodapi-Key`。请求体必须包含字符串 `region` 和 `keyword`。文档列出的市场代码为 `TH`、`SG`、`PH`、`ID`、`MY` 和 `VN`。可选字符串 `cursor` 默认值为 `"0"`，用于分页。

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-search" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"SG","keyword":"home storage"}'
```

示例中的搜索词仅用于演示请求格式。请按团队的目标市场和研究问题替换关键词。把 API Key 保存在环境变量或密钥管理服务中。

## 先在 Playground 查看实际结果

官方页面说明接口按关键词搜索商品，并默认使用 Mall 店铺筛选。公开成功响应示例只展示 `{ "code": 0, "data": {} }`，没有列出搜索结果的具体字段。请在[商品搜索接口 Playground](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-search)测试目标市场和关键词，再根据账户实际返回内容设计内部筛选流程。

查看 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 了解服务。需要定制搜索流程或数据接入，可通过[联系页面](https://bodapi.com/contact)沟通。
