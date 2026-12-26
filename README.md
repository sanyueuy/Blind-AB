# Blind-AB

[中文说明](#中文说明) · [Research article](https://aimai.me/en/posts/2026-11-23-when-lora-breaks-composition/) · [MIT](LICENSE)

[Download the offline page](https://github.com/sanyueuy/Blind-AB/releases/download/v0.1.0/Blind-AB.html) and open it in a modern browser. Click **Try 3 examples** to start. No server, packages or account required.

![Blind comparison of two generated landscape examples](preview.png)

## Run a comparison

1. Prepare two folders with the same unique filenames, such as `001.png`, `002.png`. Choose the files in each folder. Pairing uses the exact filename including extension and case. PNG, JPEG and WebP are supported.
2. Set one criterion for each dimension before rating. Decide whether composition means a preferred framing or fidelity to a specific brief. Give each evaluator the same instructions.
3. The page shuffles the pairs and independently swaps sides for each pair. Click either image to zoom. Choose left, tie or right separately for composition, style and overall preference. You can go back before revealing the results.
4. Export JSON after the last vote. The table counts A wins, ties and B wins separately. The exported rows contain a one-based pair index in sorted filename order, the original group shown on the left and the decoded votes. Keep your sorted filename list separately.

## Local storage and limits

This page works offline. It uses local blob URLs for the selected files. Where browser storage and Web Crypto are available, it saves the order, flip flags, progress and answers locally under a key derived from names and file contents. Reselect the same files in the same sets on the same browser and page to resume an unfinished study. The status line shows when progress is session-only. Export before starting a fresh run.

The interface hides the source labels until reveal. A person with access to the browser can still inspect the assignment. For independent ratings, let someone else prepare the sets and remove visual watermarks. Use a separate browser profile per evaluator. A single person's votes describe that person's preferences.

## Development

All runtime code is in [index.html](index.html). The optional browser test uses Playwright and a local Chromium installation.

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tests/browser.cjs
```

## 中文说明

[下载单文件网页](https://github.com/sanyueuy/Blind-AB/releases/download/v0.1.0/Blind-AB.html)，用浏览器打开即可。点击「试做 3 题」可以直接体验。右上角可以切换中英文。

把两套方案的图片分别放在两个文件夹，保证文件名与扩展名一一对应。分别多选 A、B 两组文件。页面随机打乱题序和左右位置。构图、风格、总体偏好分别投票，允许平局。点击图片可以放大。

支持本地存储的浏览器会保存未完成的进度，重新选择相同文件即可续评。图片留在本机。完成后导出 JSON，再开始下一轮。导出文件不含原始图片和文件名。题号对应按文件名排序后的序号，从 1 开始。页面能隐藏来源标签，不能防止查看浏览器数据。单人结果只能说明个人偏好。

[研究原文](https://aimai.me/posts/2026-11-23-when-lora-breaks-composition/) · [LoRA-Inspector](https://github.com/sanyueuy/LoRA-Inspector) · [LoRA-XRay](https://github.com/sanyueuy/LoRA-XRay) · [LoRA-Router](https://github.com/sanyueuy/LoRA-Router) · [LoRA-Anchor](https://github.com/sanyueuy/LoRA-Anchor) · [Image-Eval](https://github.com/sanyueuy/Image-Eval)
