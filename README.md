# Local Image Toolbox

**[▶ Live demo](https://948195872.github.io/local-image-toolbox/)**

Compress, resize and convert images **entirely in your browser**.
No upload, no sign-up, no watermark, no "premium" — your files never
leave your device.

图片压缩 / 改尺寸 / 转格式，**全部在浏览器本地处理**：
不上传、不注册、没水印、不要会员，文件不出你的设备。

## Features

- 📷 Drag & drop multiple images at once
- 🗜️ Compress to JPEG / WebP / PNG with a quality slider
- 📐 Resize with max width/height (aspect ratio kept, never upscales)
- 📊 See before/after size and savings % for every file
- ⬇️ Download one by one or all at once
- 🔒 100% local via the Canvas API — works offline once loaded

Typical uses: shrinking phone photos before sending, fitting upload size
limits, converting PNG screenshots to WebP/JPEG for the web.

常见场景：发照片前先压一压、绕过上传大小限制、把 PNG 截图转成
WebP/JPEG 放到网页上。

## Run locally

```bash
# just open index.html, or serve it:
python3 -m http.server 8000
# tests (Node):
node test/toolbox.test.js
```

## Notes

- JPEG has no transparency — transparent areas become white.
- PNG is lossless, so the quality slider does not affect it.
- "Download all" triggers one download per file; your browser may ask
  permission for multiple downloads.

## License

MIT
