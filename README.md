# Chord Swap Lab｜同 4 顆，只換最後一顆

**Same four chords, swap only the last one.** A tiny A/B lab for hearing how one final chord changes the feeling of the most common pop progression I–V–vi–IV.

同樣 4 顆和弦，只換最後一顆，聽起來就從「回家」變成「故事還沒講完」。這是胡安格和弦小工具的續集實驗：前三顆完全不動，只對照最後一顆。

## 功能 Features
- 8 個大調調性（C G D A E F Bb Eb），即時移調
- 5 種最後一顆：原版 IV、IVmaj9、ii9、vi、IVsus4，附中英感受說明與組成音
- A/B 播放（瀏覽器 WebAudio 合成，非真人演奏錄音）、一鍵複製進行文字
- 純函式核心 `src/chords.js`，可被其他專案 import

## 快速開始 Quick start
```bash
npm test        # 13 tests
npm run demo    # print all 5 variants in C
# open index.html via a static server, e.g. npx serve .
```
範例 Example:
```
C 大調 I–V–vi–IV：C → G → Am → F（原版 IV，明亮、回到原點）
C 大調 I–V–vi–IVmaj9：C → G → Am → Fmaj9（進階 IVmaj9，多一層空氣感）
C 大調 I–V–vi–ii9：C → G → Am → Dm9（轉折 ii9，不急著回家）
```
## 教學 Tutorial
見 [docs/tutorial-zh-TW.md](docs/tutorial-zh-TW.md)：為什麼只換最後一顆、五種結尾怎麼選、寫跨年歌時怎麼用。

## 測試證據 Tests
`node --test` 13/13 通過（2026-12-29 本機實測）：移調、五種變體、組成音、A/B 比較只差最後一顆、複製格式、錯誤輸入。

## 作者 About
胡安格 HUNAG｜做音樂的人，做城市的人。唱歌的人 × 做軟體的人，網站・系統・AI 工具開發接案中。MIT License.
