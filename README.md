# KGIS Workday 報加班 Skill

> **English summary:** An unofficial AI skill for Workday time tracking: find unreported overtime, file overtime requests, split time blocks, submit the weekly timesheet and check leave balances. It asks for confirmation before submitting. Not an official KGI or Workday tool; check that your company allows AI tools to read Workday pages.

讓 AI 幫你處理 Workday 的工時：找出漏報的加班、申請加班、切分工時、提交整週工時、查休假結餘。送出前都會先給你確認。

這是同事自製的工具，不是凱基或 Workday 的官方工具。

## 安裝

1. 按這個頁面的「Code」→「Download ZIP」，解壓縮。
2. 把資料夾改名為 `workday-timesheet`，放到 `~/.claude/skills/`。
3. 安裝 Claude in Chrome 擴充功能，並在 Chrome 登入 Workday。
4. 對 Claude 說「幫我看 Workday」。

會用 git 的人可以直接執行：

```bash
git clone https://github.com/AstonLu/kgis-workday-overtime.git ~/.claude/skills/workday-timesheet
```

用其他 AI 工具時，請它先讀 `SKILL.md`。那個工具要能操作你的瀏覽器並執行 JavaScript。目前只用 Claude 測過。

## 你可以這樣說

- 「幫我看 Workday」：列出可申請的加班、要切分的日期、可提交的週和打卡異常
- 「12/28 幫我申請加班，18:00 到 19:00」
- 「主管核准了，幫我切分工時」
- 「我還剩多少假」

## 預設值

- 正常工時 8:30–17:30
- 加班從 18:00 起算，做滿 1 小時才報，之後每 30 分鐘一單位
- 加班換成補休，不領加班費

第一次使用時，AI 會告訴你這些預設值。公司的 Workday 網址已經設定好。班表不同或想領加班費，直接跟它說。設定存在你電腦的 `config.md`，不會上傳。每次申請加班，它都會問你理由。

## 使用前要知道

- 請先確認公司允許 AI 工具讀取 Workday 頁面。讀到的工時和休假內容會進入 AI 對話。
- 你要對提交的工時負責。請核對後再同意送出。
- 不要把你的 `config.md`、Workday 截圖或個人資料貼到這個 GitHub 頁面。
