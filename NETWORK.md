# Network Testing — Thimi Road Connect

Complete this file only after publishing and testing your own live GitHub Pages website. Do not guess status codes, headers or DNS output.

## 1. Live page URL
[Paste your actual HTTPS GitHub Pages URL]

## 2. URL anatomy
- Scheme: `https`
- Host: [actual host]
- Path: [actual path]
- Query string: [none, or actual query]

## 3. Page request
- Request URL: [copy from Chrome DevTools]
- Method: [actual method]
- Status code: [actual status]
- Screenshot: `screenshots/page-request.png`

## 4. data.json request
- Request URL: [copy from Chrome DevTools]
- Method: [actual method]
- Status code: [actual status]
- Screenshot: `screenshots/data-json-request.png`

## 5. Response headers
Record three actual response headers and explain their meanings.

| Header | Actual value | Meaning |
|---|---|---|
| Content-Type | [actual value] | Describes the response media type. |
| Cache-Control | [actual value] | Gives caching instructions. |
| ETag or Last-Modified | [actual value] | Helps identify whether a resource has changed. |

## 6. Second load
[Describe what DevTools actually shows: 304, 200 from cache, or another result.]

Screenshot: `screenshots/second-load.png`

## 7. DNS lookup
Run `nslookup YOUR-USERNAME.github.io` and paste the actual terminal output here.

Screenshot: `screenshots/nslookup.png`

## 8. Static or dynamic?
Explain your conclusion. GitHub Pages serves static files, while JavaScript can make the page interactive in the browser. The final explanation should describe your implementation accurately.
