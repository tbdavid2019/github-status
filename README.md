# github-status

**不用架 server、不會破圖的 GitHub 統計卡。**

GitHub Actions 每天靜態生成卡片並 commit 回 repo，訪客看到的是圖片檔案，
不打 GitHub API、沒有 rate limit、不會因為公開 instance 過載變破圖。

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](./LICENSE)

## 四張卡

![GitHub status](https://raw.githubusercontent.com/tbdavid2019/github-status/main/generated/status.gif)

![GitHub stats](https://raw.githubusercontent.com/tbdavid2019/github-status/main/generated/stats.svg)

![Top languages](https://raw.githubusercontent.com/tbdavid2019/github-status/main/generated/languages.svg)

![Top repositories](https://raw.githubusercontent.com/tbdavid2019/github-status/main/generated/top-repos.svg)

- `status.gif`：動畫統計卡（Stars、Forks、Contributions、Profile Grade）
- `stats.svg`：同一份統計的靜態 SVG 版
- `languages.svg`：全部 repo 的語言比例
- `top-repos.svg`：熱門 repo 排行（含 fork 的專案，數字與帳號總覽一致）
- `stats.json`：原始數據，要自己加工也可以

## 三步驟用在你的首頁

1. **Fork 這個 repo**——不用改任何設定，卡片自動生成 repo 擁有者的統計。
2. **啟用 Actions**：到你 fork 的 Actions 分頁，按下啟用 workflow，
   再手動跑一次 `Update generated GitHub stats`（之後每天自動更新）。
3. **貼到你的 profile README**，把 `YOUR_LOGIN` 換成你的帳號：

```md
![GitHub status](https://raw.githubusercontent.com/YOUR_LOGIN/github-status/main/generated/status.gif)
![GitHub languages](https://raw.githubusercontent.com/YOUR_LOGIN/github-status/main/generated/languages.svg)
![Top repositories](https://raw.githubusercontent.com/YOUR_LOGIN/github-status/main/generated/top-repos.svg)
```

數字沒變的日子不會產生空 commit，repo 歷史保持乾淨。

## 設定

在 workflow 的 `env` 或本機環境變數調整：

| 環境變數 | 預設 | 說明 |
|---|---:|---|
| `TARGET_LOGIN` | repo 擁有者 | 要統計的帳號；fork 後不用填，自動用你的帳號 |
| `OUTPUT_DIR` | `generated` | 輸出目錄 |
| `INCLUDE_FORKS` | `true` | Stars 與熱門 repo 是否含 fork 專案 |
| `INCLUDE_ARCHIVED` | `true` | 是否含封存 repo |
| `MAX_LANGUAGE_REPOS` | `0`（全部） | 語言統計最多查幾個 repo |
| `LANGUAGE_CONCURRENCY` | `8` | 語言查詢並行數 |
| `EXCLUDE_LANGUAGES` | `Fluent` | 排除的語言，逗號分隔 |
| `EXCLUDE_REPOS` | （無） | 排除的 repo 名稱或 `owner/name`，逗號分隔 |
| `TOP_LANGUAGE_COUNT` | `8` | 語言卡顯示幾種語言 |
| `TOP_REPO_COUNT` | `6` | 熱門 repo 卡顯示幾個 |

## 本機執行

```bash
export TARGET_LOGIN=YOUR_LOGIN
export GITHUB_TOKEN=<你的 token>
npm ci
npm run generate
```

公開統計用 Actions 內建 token 就夠；要含私人貢獻，需要有權限的使用者 token。

## 原理

REST 抓帳號、repo 與語言 bytes，GraphQL 抓當年 contributions，
生成 GIF/SVG/JSON 後 commit 回 repo。API 請求有 retry/backoff，
語言查詢有限並行；統計沒變時保留舊檔案，不產生空 commit。

## License

[GNU Affero General Public License v3.0](./LICENSE)
