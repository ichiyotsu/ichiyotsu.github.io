# TokiPage 发版公告联动
 
每次正式版发布完成并通过下载校验后，同批更新 TokiPage：
 
1. 从已公开的 GitHub Release 核对版本标签、发布时间、平台、APK/EXE 名称与可下载地址；仅正式版进入默认下载，Test 不替代正式版。
2. 为本次正式版建立 `updates/<app>-<version>/index.html`，沿用现有公告正文样式。明确变化、未开放的能力、数据迁移与签名变化、兼容性和正版 Release 链接；不把未验证功能写成已发布。
3. 在 `news/index.html` 新增「已发布」卡片，保留历史公告；首页公告栏同步为当前主要版本，软件详情页的公告链接与兼容信息同步更新；首屏下载按钮只显示平台名称，由动态查询在核实最新正式版后显示版本及准确安装包地址。
4. 若涉及新文案，同步 `assets/js/toki-language.js` 的中英文映射；更新相关资源缓存版本及 `site-build.json` 和各 HTML 的 `data-toki-build`。
5. 核查公告入口、旧版存档、详情页、下载链接、移动布局、语言切换和 GitHub Pages 部署。部署成功后再记录为完成。
 
历史公告不得改写成新版本。软件页初始只显示 Android/Windows 平台名称，按钮前往对应仓库的 Latest Release 页面；动态查询成功后，才显示最新已验证的正式版版本号与安装包链接，网络失败仍可打开正式发版页，避免闪现旧版本。所有 Test、测试及预览版仅在 GitHub Releases 发布，不得进入 TokiPage 公告、首页公告或正式下载渠道。每个软件仓库仅保留最新一个可下载且验证通过的 Test release；新 Test 发布成功后删除旧 Test release（不删除标签或源码），正式版 release 及其历史公告照常保留。
