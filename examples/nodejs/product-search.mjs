/** Search TikTok Shop products with Bodapi's API.
 * Set BODAPI_API_KEY and BODAPI_API_BASE_URL in your environment.
 */
const apiKey = process.env.BODAPI_API_KEY;
const apiBaseUrl = process.env.BODAPI_API_BASE_URL?.replace(/\/$/, "");

if (!apiKey || !apiBaseUrl) {
  throw new Error("Set BODAPI_API_KEY and BODAPI_API_BASE_URL first.");
}

const response = await fetch(
  `${apiBaseUrl}/api/tiktok-app-data/v1/tiktok-app-product-search`,
  {
    method: "POST",
    headers: {
      "X-Bodapi-Key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      region: "TH",
      keyword: "wireless earbuds",
      cursor: "0",
    }),
    signal: AbortSignal.timeout(30000),
  },
);

if (!response.ok) {
  throw new Error(`Bodapi request failed: HTTP ${response.status}`);
}

const result = await response.json();
console.log(result);
// Inspect the live response schema before relying on fields inside result.data.
