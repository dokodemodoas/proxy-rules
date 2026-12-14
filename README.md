# proxy-rules

自用 Surge 模块与脚本仓库。

## 目录结构

```text
.
├── modules/   # Surge 模块文件 (.sgmodule)
└── scripts/   # 对应重写/拦截脚本 (.js)
```

## 模块列表

| 模块名称 | 说明 | 远程引用链接 |
| --- | --- | --- |
| 云快充充电小程序去广告 | 移除云快充充电微信小程序广告、部分快捷入口、营销活动与个人中心推广元素 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/ykc-adblock.sgmodule` |
| 星驿付去广告 | 拦截星驿付开屏广告、首页横幅/弹窗/悬浮/我的页面推广及原生广告服务 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/xingyifu-adblock.sgmodule` |
| 星驿秘书去广告 | 拦截星驿秘书开屏广告、系统公告及弹窗 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/xingyimishu-adblock.sgmodule` |
| 动卡空间开屏广告拦截 | 按开屏广告图片尺寸（默认 750×1330 范围）拦截动卡空间开屏广告 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/dongkakongjian-adblock.sgmodule` |
| 买单吧开屏广告拦截 | 按开屏广告图片尺寸（默认 1242×2688 范围）拦截交通银行买单吧开屏广告 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/maidanba-adblock.sgmodule` |
| 虎扑去广告（开屏不白屏） | `goblin` 广告接口本地 mock 空广告，避免 REJECT 导致开屏白屏干等 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/hupu-adblock.sgmodule` |
| 卡牛信用管家广告净化 | 去开屏广告、首页贷款广告、“新手教程”以及底部“借钱”和“日历”入口 | `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/modules/cardniu-adblock.sgmodule` |

## 使用方法

1. 在 Surge（iOS / macOS）中打开 **模块 (Modules)** -> **安装新模块 (Install New Module)**。
2. 粘贴上方的 `.sgmodule` 远程链接并确认安装。
3. 确保 Surge 已开启 **MITM** 并安装、信任 Surge CA 证书（各模块会自动将所需域名追加到 MITM `hostname` 列表）。

## 注意事项

- **动卡空间 / 买单吧**：按开屏素材像素尺寸识别（默认适配抓包确认的 `750×1330` 与 `1242×2688` 范围）；若其他机型未命中，可查看 Surge 脚本日志中打印的实际分辨率并调整对应脚本顶部的尺寸范围参数。
- **虎扑**：需禁用其他去广告合集模块里的虎扑规则，避免与本模块冲突。

## 新增模块约定

后续新增规则建议保持统一结构：

- 对应脚本放到 `scripts/<name>.js`
- 对应模块放到 `modules/<name>.sgmodule`，并在 `script-path=` 中引用对应的 `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/scripts/<name>.js` 链接
