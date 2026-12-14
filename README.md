# proxy-rules

自用 Surge 模块与脚本仓库。

## 目录结构

```text
.
├── modules/
│   └── adblock.sgmodule   # 统一去广告合集模块
└── scripts/               # 各应用对应的重写/拦截脚本 (.js)
```

## 模块订阅

直接安装这一个合集模块即可（后续增删规则后在 Surge 点击更新模块即可同步）：

```text
https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/adblock.sgmodule
```

### 已收录规则

| 应用 | 说明 | 对应脚本 / 方式 |
| --- | --- | --- |
| 云快充充电小程序 | 移除广告、部分快捷入口、营销活动与个人中心推广元素 | `scripts/ykc.js` + `[URL Rewrite]` |
| 星驿付 | 拦截开屏广告、首页横幅/弹窗/悬浮/我的页面推广及原生广告服务 | `scripts/xingyifu.js` |
| 星驿秘书 | 拦截开屏广告、系统公告及弹窗 | `scripts/xingyimishu.js` |
| 动卡空间 | 按开屏广告图片尺寸（默认 750×1330 范围）拦截开屏广告 | `scripts/dongkakongjian.js` |
| 买单吧 | 按开屏广告图片尺寸（默认 1242×2688 范围）拦截开屏广告 | `scripts/maidanba.js` |
| 虎扑 | `goblin` 广告接口本地 mock 空广告，避免 REJECT 导致开屏白屏干等 | `[Map Local]` + `[Rule]` |
| 卡牛信用管家 | 去开屏广告、首页贷款广告、“新手教程”以及底部“借钱”和“日历”入口 | `scripts/cardniu.js` + `[Rule]` |

## 使用方法

1. 在 Surge（iOS / macOS）中打开 **模块 (Modules)** -> **安装新模块 (Install New Module)**。
2. 粘贴上方的 `adblock.sgmodule` 远程链接并确认安装。
3. 确保 Surge 已开启 **MITM** 并安装、信任 Surge CA 证书（模块会自动追加所需域名到 MITM `hostname` 列表）。

## 注意事项

- **动卡空间 / 买单吧**：按开屏素材像素尺寸识别（默认适配抓包确认的 `750×1330` 与 `1242×2688` 范围）；若其他机型未命中，可查看 Surge 脚本日志中打印的实际分辨率并调整对应脚本顶部的尺寸范围参数。
- **虎扑**：需禁用其他去广告合集模块里的虎扑规则，避免与本模块冲突。

## 后续增删规则

1. 若需要脚本，在 `scripts/` 中新增或删除对应 `.js` 文件。
2. 在 `modules/adblock.sgmodule` 中增删对应的 `[Rule]`、`[URL Rewrite]`、`[Map Local]`、`[Script]` 条目，并同步维护 `[MITM]` 的 `hostname` 列表。
3. 推送到 GitHub 后，在 Surge 中更新模块即可生效。
