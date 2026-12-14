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

## 使用方法

1. 在 Surge（iOS / macOS）中打开 **模块 (Modules)** -> **安装新模块 (Install New Module)**。
2. 粘贴上方的 `.sgmodule` 远程链接并确认安装。
3. 确保 Surge 已开启 **MITM** 并安装、信任 Surge CA 证书（本模块会自动将 `api.ychxing.com` 与 `hanguw.ykccn.com` 追加到 MITM hostname 列表）。

## 新增模块约定

后续新增规则建议保持统一结构：

- 对应脚本放到 `scripts/<name>.js`
- 对应模块放到 `modules/<name>.sgmodule`，并在 `script-path=` 中引用对应的 `https://raw.githubusercontent.com/dokodemodoas/proxy-rules/main/scripts/<name>.js` 链接
