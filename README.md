# Database X-Ray

Map tables, primary keys and foreign keys from SQL.

[Open tool](https://deepakdevlabs18.github.io/reverse-engineering-toolkit/database-x-ray/) · [All tools](https://github.com/DeepakDevLabs18/reverse-engineering-toolkit)

Paste CREATE TABLE statements. Includes Mermaid diagram text. Supports simple names and inline or table constraints. ALTER TABLE is outside scope.

Select **Try a sample**, inspect the report, then clear the example and try your own input. Save a JSON report locally.

## Run locally

[Download ZIP](https://github.com/DeepakDevLabs18/database-x-ray/archive/refs/heads/main.zip), extract the folder and open **index.html**. No build or account required. The linked demo is hosted in the shared toolkit.

Inputs stay in your browser. Check reports for private data before sharing.

## Development

Run `node test.mjs` with Node 22 or later. The analysis lives in tool.js and the browser controls live in app.js.

[MIT license](LICENSE)
