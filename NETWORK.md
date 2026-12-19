# Network Testing — Thimi Road Connect

Complete this file only after publishing and testing your own live GitHub Pages website. Do not guess status codes, headers or DNS output.

## 1. Live page URL
[https://romanshadevi433-ux.github.io/SDG-11-Connect-Road/]

## 2. URL anatomy
- Scheme: `https`
- Host: [romanshadevi433-ux.github.io]
- Path: [/SDG-11-Connect-Road/]
- Query string: [none]

## 3. Page request
- Request URL: [https://romanshadevi433-ux.github.io/SDG-11-Connect-Road/]
- Method: [GET]
- Status code: [304 Not Modified]
![Thimi Road Connect Website Screenshot](screenshot/(page request.png))

## 4. data.json request
- Request URL: [https://romanshadevi433-ux.github.io/SDG-11-Connect-Road/data.json]
- Method: [GET]
- Status code: [200 OK (from disk cache)]
- ![Thimi Road Connect Website Screenshot](screenshot/(data.json.png))

## 5. Response headers
Record three actual response headers and explain their meanings.

| Header | Actual value | Meaning |
|---|---|---|
| Content-Type | [application/json; charset=utf-8] | Describes the response media type. |
| Cache-Control | [max-age=600] | Gives caching instructions. |
| ETag or Last-Modified | ["6b263162-3"] | Helps identify whether a resource has changed. |

## 6. Second load
[After the reload the status changed to 304 and size became 0.1kb]

![Thimi Road Connect Website Screenshot](screenshot/(reload.png))

## 7. DNS lookup
'nslookup romanshadevi433-ux.github.io'

![Thimi Road Connect Website Screenshot](screenshot/(nslookup.png))


## 8. Static or dynamic?
Thimi Road Connect is a static website hosted using GitHub Pages. HTML, CSS and JavaScript files are delivered to the browser as static files. JavaScript makes the website interactive by allowing users to search, filter and sort road reports. The website also loads road information from data.json. Suggestions submitted through the form are saved in the user's browser rather than directly to a server database.
