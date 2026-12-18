# 用一个 API 查询东南亚 TikTok Shop 商品详情

做选品工具、竞品监控或商品数据看板时，团队常要围绕商品 ID 获取商品详情。Bodapi 的东南亚 TikTok Shop App 商品详情接口，让应用通过一次 REST 请求提交市场代码和商品 ID，获取商品详情数据。

## 适用场景

当你的系统已经掌握商品 ID，需要将商品详情加入内部目录、市场研究流程或监控任务时，可以调用此接口。它也能作为更完整的商品数据流程入口：先用商品搜索发现候选商品，再用详情接口查询指定商品。

官方产品页概述的主要市场包括新加坡（SG）、泰国（TH）、印度尼西亚（ID）、马来西亚（MY）和越南（VN）。此接口参数枚举还列有菲律宾（PH）。实际使用前可在接口 Playground 验证目标市场。

## 请求参数

- `region`：必填字符串，默认 `SG`；文档枚举为 `SG`、`TH`、`ID`、`MY`、`VN`、`PH`。
- `product_id`：必填字符串，TikTok Shop 商品 ID。
- 请求头：必填 `X-Bodapi-Key`。

## 调用示例

```bash
curl -X POST "https://gateway.bodapi.com/api/tiktok-app-data/v1/tiktok-app-product-info" \
  -H "X-Bodapi-Key: $BODAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"region":"TH","product_id":"YOUR_PRODUCT_ID"}'
```

把 `YOUR_PRODUCT_ID` 换成目标商品 ID，并将 API Key 放在环境变量中。不要把密钥写进公开仓库。

## 能获取哪些字段？

接口用途是获取商品详情。官方示例公开了 `{ "code": 0, "data": {} }` 的响应外层结构，但没有列出 `data` 中的具体业务字段。请在 [官方接口文档](https://bodapi.com/apis/tiktok-app-data/v1/tiktok-app-product-info) 的 Playground 查看实时响应，再按实际返回字段映射到你的数据模型。

## 开始接入

打开 [TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看产品与接口详情，或在[套餐页面](https://bodapi.com/apis/tiktok-app-data/plans)了解调用额度。若要增加市场、扩展字段或定制集成，可通过[联系页面](https://bodapi.com/contact)沟通。


## 相关 TikTok Shop API 文档

相关接口：商品搜索（Mall 筛选）](04-product-search.md) · [商品详情（东南亚）](01-product-detail-sea.md) · [店铺商品列表](05-shop-product-list.md) · [店铺信息](06-shop-info.md) · [商品评论](02-product-comments.md)

查看完整的 [API 文档索引](../README.md)，或访问 [Bodapi TikTok App Data API](https://bodapi.com/apis/tiktok-app-data) 查看接口、试用和套餐信息。


## 相关 TikTok Shop API 文档

继续阅读：[商品搜索](04-product-search.md) · [商品评论](02-product-comments.md) · [店铺商品列表](05-shop-product-list.md) · [店铺信息](06-shop-info.md)。查看[完整接口索引](../README.md)或[Bodapi 产品页](https://bodapi.com/apis/tiktok-app-data)。
