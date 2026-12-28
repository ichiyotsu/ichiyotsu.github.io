(() => {
 "use strict";
 const dictionary = new Map(Object.entries({
 "TokiCanvas Test.3 测试预览 · TokiPage": "TokiCanvas Test.3 preview · TokiPage",
 "统一悬浮标题与设置布局，减少重复图像加载。": "Consistent floating headers and settings, with less redundant image loading.",
 "页面设计更统一": "A more consistent page design",
 "统一主页面与二级页面的标题、导航、按钮及设置布局，保留原有渐进模糊，并增强深色筛选态对比。": "Main and secondary screens share consistent headers, navigation, buttons and settings, retaining progressive blur and increasing dark-mode filter contrast.",
 "更轻量的图像加载": "Lighter image loading",
 "漫画原图与翻译图按需互斥加载；封面优先，辅助取色合并重复请求、限制并发并支持取消。": "Manga originals and translated images load as needed rather than in parallel. Covers take priority; auxiliary color extraction coalesces duplicate requests, limits concurrency and supports cancellation.",
 "从 Test.1 或 Test.2 升级": "Upgrade from Test.1 or Test.2",
 "原应用包名和签名保持一致，可直接覆盖安装 Test.3，无需卸载。Android 13 及以上。": "The application ID and signing certificate are unchanged. Install Test.3 over the previous preview without uninstalling. Android 13 and above.",
 "418 项 JVM 单元测试、Android 构建及签名校验通过。真机界面、帧率、功耗和实际账号登录仍待验收，本次不是正式版。": "All 418 JVM tests, the Android build and signing verification passed. On-device visuals, frame rate, power use and live account login still need acceptance testing. This is not a stable release.",
 "测试预览": "Test preview",
 "TokiCanvas Test.2 测试预览 · TokiPage": "TokiCanvas Test.2 preview · TokiPage",
 "更多页面采用 Codesign，保留顶栏渐进模糊，并优化推荐加载。": "More screens adopt Codesign, keeping the progressive header blur and improving recommendation loading.",
 "更一致的界面": "A more consistent interface",
 "按钮、筛选栏、设置行、输入框和弹窗统一遵循 Codesign；顶栏原有渐进模糊保留，边距、圆角和动效更加一致。": "Buttons, filters, settings rows, inputs and dialogs follow Codesign while retaining the existing progressive header blur, with more consistent spacing, corners and motion.",
 "更稳定的推荐与分页": "More reliable recommendations and pagination",
 "插画、漫画、小说推荐支持取消过期请求、去重与防止循环翻页；刷新失败时保留已有内容，账号切换不混用旧结果。": "Artwork, manga and novel recommendations cancel stale requests, remove duplicates and prevent pagination loops. Failed refreshes retain existing content, and account switches isolate old results.",
 "从 Test.1 升级": "Upgrade from Test.1",
 "原应用包名和签名保持一致，Test.1 可直接覆盖安装 Test.2，无需卸载。Android 13 及以上。": "The application ID and signing certificate are unchanged. Install Test.2 over Test.1 without uninstalling. Android 13 and above.",
 "测试版说明": "Preview notes",
 "Android 构建、JVM 单元测试及签名校验已通过。真机界面、实际登录和在线功能仍待验收，本次不是正式版。": "The Android build, JVM unit tests and signing verification passed. On-device visuals, actual login and online features still need acceptance testing. This is not a stable release.",
 "下载测试版": "Download the preview",
 "悬浮界面、搜索和播放器更顺手；本次需一次性签名迁移。": "Floating controls, search, and playback refinements; this upgrade requires a one-time signing migration.",
 "新增 Canva Sans 六款字重与样式，修复应用内更新安装。": "Six Canva Sans styles and a fix for in-app update installation.",
 "多模型 AI 对话客户端，正式版即将推出。": "A multi-model AI chat client; the stable release is coming soon.",
 "TokiMusic 0.2.2 正式发布 · TokiPage": "TokiMusic 0.2.2 released · TokiPage",
 "TokiFonts 0.1.15 正式发布 · TokiPage": "TokiFonts 0.1.15 released · TokiPage",
 "从 0.2.1 升级需先保留重要本地资料，再卸载旧正式版并安装 0.2.2；应用内设置及私有数据可能丢失。": "To upgrade from 0.2.1, save important local information, uninstall the old stable app, and install 0.2.2. Local settings and private data may be lost.",
 "0.1.14 用户这一次请手动下载 APK 覆盖安装，无需卸载。": "If you use 0.1.14, download the APK manually and install it over the old app this time. No uninstall is needed.",
 "查看更新说明": "Read release notes",
 "下载正式版": "Download the stable release",
 "软件介绍 ↗": "App overview ↗",
 "重要：这次升级不能直接覆盖": "Important: this version is not an in-place upgrade",
 "0.2.2 沿用正式包名，但签名已统一。从 0.2.1 升级时，请先自行保留重要本地资料，再卸载旧正式版并安装新版。本地设置、历史、收藏及应用私有下载可能丢失；Test 与正式版仍是独立包，不必卸载 Test。": "0.2.2 keeps the stable package name but uses the unified signer. If upgrading from 0.2.1, save important local information yourself, then uninstall the old stable app and install the new one. Settings, history, favorites, and private downloads may be lost. Test and stable are still separate apps; there is no need to uninstall Test.",
 "悬浮组件和双主题": "Floating controls and two themes",
 "Codesign 统一悬浮组件；可视化新增四档，默认 50%。Toki 与 Ins 两套主题继续保留，欢迎页与歌手页也做了改进。": "Codesign unifies the floating controls and introduces four visualization levels, with 50% as the default. Both the Toki and Ins themes remain, and the welcome and artist pages have been refined.",
 "搜索与发现更好用": "Easier search and discovery",
 "输入时可以查看搜索联想；历史支持长按再次搜索或删除，四类搜索结果可预先加载。歌手艺术字、私人雷达入口和列表操作一并调整。": "See suggestions as you type, long-press past searches to search again or delete them, and preload results in four categories. Artist typography, the personal radar entry, and list actions have also been updated.",
 "播放器衔接更自然": "More continuous player transitions",
 "MiniPlayer 展开和收回采用连续近线性动画，封面、标题与控件衔接更平滑。顺序、单曲、随机播放模式及队列恢复、本地媒体扫描、更新安装稳定性也有所改进。": "The MiniPlayer expands and collapses with a near-linear motion, with smoother transitions for artwork, titles, and controls. Playback modes, queue restoration, local media scanning, and app update installation stability are improved too.",
 "音源与版本说明": "Music sources and platform",
 "QQ Music 音源暂时关闭修复；算法推荐和音乐上报仍未开放。本地历史继续保留。仅面向 Android 16 及以上，本次没有 Windows 版本。": "The QQ Music source is temporarily disabled for repairs. Algorithmic recommendations and listening reports are still unavailable; local history remains. This release supports Android 16 or later only. No Windows build is included.",
 "Canva Sans 可以预览和下载": "Preview and download Canva Sans",
 "加入 Canva Sans 常规、中等、粗体及相应斜体，共六款。": "Canva Sans Regular, Medium, Bold, and their italic variants are now available—six styles in total.",
 "应用内更新安装修复": "Fixed in-app update installation",
 "修复更新包下载完却未唤起安装器的问题，同时完善下载完整性检查和失败重试。": "An update download now opens the system installer correctly; integrity checks and retry handling have also been improved.",
 "机型支持数据更清晰": "Clearer model support data",
 "整理地区、型号代码与固件分组的展示和搜索，保留未实测标记。": "Region, model-code, and firmware groups are clearer to browse and search. Untested entries remain marked.",
 "从 0.1.14 升级": "Upgrading from 0.1.14",
 "这一次请手动下载 0.1.15 的 APK，直接覆盖安装即可，不用卸载旧版。": "This time, download the 0.1.15 APK manually and install it over the existing app. No uninstall is necessary.",
 "TokiChat 多模型 AI 对话客户端，正式版即将推出。": "TokiChat, a multi-model AI chat client. Stable release coming soon.",
 "多模型 AI 对话，即将推出": "Multi-model AI chat, coming soon",
 "对话，不止一种可能": "More than one way to chat",
 "TokiChat 功能介绍": "TokiChat features",
 "一个界面，多种模型": "One interface, many models",
 "面向移动端的 AI 对话工具，用 Codesign 统一聊天界面与交互。正式版仍在开发中。": "A mobile AI chat app with a unified Codesign interface and interactions. The stable release is still in development.",
 "连接自己的模型服务": "Connect your own model service",
 "试验版本已接入 GPT、Gemini、Claude、DeepSeek 兼容接口；使用实际服务时需自行配置可用的接口和凭据。": "Experimental builds support GPT-, Gemini-, Claude-, and DeepSeek-compatible endpoints. Configure a working endpoint and your own credentials to use a real service.",
 "从上一次对话继续": "Pick up your last conversation",
 "聊天记录、回复停止与重试，帮助你更从容地整理想法。": "Conversation history, stop, and retry help you gather your thoughts at your own pace.",
 "和 Hibiscus 一起成长": "Grow with Hibiscus",
 "正在验证与 Hibiscus 的接口兼容性；目前它的真实推理服务尚未部署，模拟对话并非真实模型回复。": "Hibiscus API compatibility is being tested. Its real inference service is not yet deployed; simulated chats are not real model responses.",
 "TokiChat 应用图标：": "TokiChat app icon: ",
 "（通过 Iconify 的 SVG 资源获取），": " (SVG obtained via Iconify), ",
 "按 108dp 画布中的 42dp 图形比例调整为网站图标。": "Adjusted for the website to a 42dp glyph on a 108dp canvas.",
 "跳到主要内容": "Skip to main content",
 "公告": "News",
 "软件": "Apps",
 "探索软件": "Explore apps",
 "即将发布": "Coming soon",
 "关于": "About",
 "联系我们": "Contact",
 "网站数据": "Site analytics",
 "网站": "Website",
 "即将上线": "Coming Soon",
 "TokiLive 直播弹幕工具，即将上线。": "TokiLive live stream chat. Coming soon.",
 "直播弹幕，随时看": "Live chat, wherever you watch",
 "TokiLive 直播弹幕工具，Coming Soon。": "TokiLive live stream chat. Coming soon.",
 "主导航": "Main navigation",
 "打开菜单": "Open menu",
 "关闭菜单": "Close menu",
 "返回菜单": "Back to menu",
 "关于 TokiPage": "About TokiPage",
 "页面路径": "Breadcrumb",
 "TokiPage 首页": "TokiPage home",
 "ichiyotsu 2026，素材许可": "ichiyotsu 2026, credits",
 "素材许可": "Credits",
 "素材许可 · TokiPage": "Credits · TokiPage",
 "关于 · TokiPage": "About · TokiPage",
 "公告 · TokiPage": "News · TokiPage",
 "TokiPage · Toki 系列软件": "TokiPage · Toki apps",
 "Toki 系列软件合集，收录音乐、字体和笔记工具及近期更新。": "Explore Toki apps for music, fonts and notes, plus their latest updates.",
 "Toki 系列软件更新与即将推出的功能。": "Updates and upcoming features across the Toki apps.",
 "搜索 TokiPage": "Search TokiPage",
 "TokiPage 搜索": "TokiPage search",
 "搜索软件或功能": "Search apps or features",
 "清空搜索": "Clear search",
 "搜索结果": "Search results",
 "没找到相关内容，试试「歌词」「字体」或「笔记」。": "Nothing found. Try “lyrics”, “fonts” or “notes”.",
 "未找到相关内容": "No results found",
 "播放器、逐字歌词与音乐回忆": "Player, word-by-word lyrics and Music Memories",
 "字体搜索、预览与下载": "Find, preview and download fonts",
 "笔记、相册与专注计时": "Notes, photos and focus timers",
 "即将推出": "Coming soon",
 "已发布": "Released",
 "全部": "All",
 "图文": "Cards",
 "列表": "List",
 "公告分类": "Announcement filter",
 "显示方式": "View",
 "底部搜索、专注计时，以及 Word 和 PDF 导入。": "Bottom search, focus timers, and Word and PDF import.",
 "新增 499 个开源字体家族，支持离线预览。": "499 open-source font families with offline previews.",
 "全屏播放器、逐字歌词和每月音乐回忆。": "A full-screen player, word-by-word lyrics and monthly Music Memories.",
 "Android 新增相册，专注可手动结束；Windows 改用 EXE 安装包。": "A photo album and manual focus endings on Android, plus a Windows EXE installer.",
 "浏览次数": "Page views",
 "浏览次数尚未发布": "Page views are not available yet",
 "下载": "Download",
 "刷新版本": "Check version",
 "最新 Beta": "Latest beta",
 "查看 Beta": "View beta",
 "最新测试版": "Latest beta",
 "前往下载": "Download",
 "支持 Android 16+": "Requires Android 16 or later",
 "支持 Android 16–17": "Supports Android 16–17",
 "支持 Android 12+": "Requires Android 12 or later",
 "支持 Windows 10 1809+ / 11": "Supports Windows 10 1809 or later and Windows 11",
 "按你的节奏听歌": "Listen at your own pace",
 "播放器": "Player",
 "从底栏，": "From the mini-player,",
 "一步到全屏。": "straight to full screen.",
 "播放器：切换详细介绍": "Toggle player details",
 "从底栏，一步到全屏。": "From the mini-player to full screen.",
 "底下那条就是正在播的歌。点开就能看封面、拖进度，要换歌就从播放列表里挑一首。": "The bar at the bottom shows what’s playing. Tap it for the artwork and playback controls, or pick another song from the queue.",
 "街灯轻轻摇晃": "The streetlights sway softly",
 "乘着夜风": "On the evening breeze",
 "慢慢地回家吧": "Let’s take our time going home",
 "歌词": "Lyrics",
 "跟着": "Sing along",
 "每个字唱。": "word by word.",
 "歌词：切换详细介绍": "Toggle lyrics details",
 "跟着每个字唱。": "Sing along word by word.",
 "支持逐字歌词的歌，唱到哪儿就亮到哪儿。听日语歌还可以把罗马音放大；不支持逐字的歌，就一行一行跟着走。": "Timed lyrics light up as each word is sung. Make the romanization larger for Japanese songs, or follow along line by line when word timing isn’t available.",
 "媒体库": "Library",
 "听过的歌，": "The songs you’ve played,",
 "不止听一遍。": "ready for another listen.",
 "媒体库：切换详细介绍": "Toggle library details",
 "听过的歌，不止听一遍。": "Give your favorite songs another listen.",
 "想找上次收藏的歌？去媒体库，按歌单、专辑或歌手翻一翻。想听回某个月常播的歌，就打开「音乐回忆」。": "Find saved tracks by playlist, album or artist. To revisit what you played most in a particular month, open Music Memories.",
 "音乐回忆": "Music Memories",
 "这个月，": "This month,",
 "你反复听了什么？": "what was on repeat?",
 "每月最常听的 30 首，收成一张歌单。": "Your 30 most-played songs of the month in one playlist.",
 "音乐回忆：切换详细介绍": "Toggle Music Memories details",
 "把常听的歌，留成一张歌单。": "Keep the songs you come back to in one playlist.",
 "想知道上个月哪首歌让你单曲循环？挑个月份打开，最多 30 首你常听的歌，都按播放次数排好了。": "Wondering what you had on repeat last month? Pick a month to see up to 30 songs, ranked by play count.",
 "开始使用 TokiMusic": "Get started with TokiMusic",
 "把播放器、媒体库和常听的歌放在一起。日文歌词可以突出罗马音，支持逐字时间轴的歌曲还可以跟着节拍读。": "Your player, library and most-played songs in one place. Follow timed lyrics word by word and make romanization easier to read on Japanese tracks.",
 "TokiMusic 功能介绍": "TokiMusic features",
 "歌词滚动演示": "Scrolling lyrics preview",
 "记 录 当 下": "Capture the moment",
 "笔记": "Notes",
 "记下来，": "Write it down.",
 "就找得到。": "Find it again.",
 "笔记：切换详细介绍": "Toggle notes details",
 "记下来，就找得到。": "Write it down and find it again.",
 "有想法就新建笔记，可以加一张封面，也可以把笔记分组或置顶。过几天想找回来，直接搜索笔记内容。": "Start a note when an idea comes to you. Add a cover, group it or pin it, then search its text when you need it again.",
 "相册": "Photos",
 "把照片": "Put your photos",
 "放回生活里。": "back in the story.",
 "相册：切换详细介绍": "Toggle photos details",
 "把照片放回生活里。": "Put your photos back in the story.",
 "在相册按日期浏览本机照片。写日记时，也可以把相关图片放进笔记，不用把画面和文字分开留。": "Browse photos on your device by date. Add them to a journal entry to keep the pictures and words together.",
 "专注": "Focus",
 "专注一段，": "Focus for a while,",
 "休息一下。": "then take a break.",
 "专注：切换详细介绍": "Toggle focus details",
 "专注一段，休息一下。": "Focus for a while, then take a break.",
 "先设定这一轮的专注与休息时长，再开始计时。之后可以回顾自己的专注记录。": "Set your focus and break lengths, start the timer, and review your sessions afterward.",
 "开始使用 TokiNote": "Get started with TokiNote",
 "用笔记收集想法，用相册整理图片。需要静下来做一件事时，打开专注计时。": "Keep ideas in notes and pictures in albums. When it’s time to concentrate, start a focus timer.",
 "TokiNote 功能介绍": "TokiNote features",
 "挑一款喜欢的字体": "Find a font you like",
 "排序": "Sort by",
 "默认": "Default",
 "名称 A–Z": "Name A–Z",
 "名称 Z–A": "Name Z–A",
 "筛选": "Filters",
 "字体展示布局": "Font view",
 "网格": "Grid",
 "试样": "Sample",
 "预览只在本机进行。字体不含的字符会以系统字体显示。": "Preview text stays on this device. Missing glyphs use the system font.",
 "浏览字体": "Browse fonts",
 "各有各的笔画，试一段自己的文字。": "Every typeface has a different feel. Try a line of your own.",
 "仅展示开源字体。未覆盖的字符会使用系统字体；输入的文字只在本机预览。": "Only open-source fonts are listed. Missing glyphs use the system font. Your preview text stays on this device.",
 "搜索字体": "Search fonts",
 "预览文字": "Preview text",
 "文字系统": "Writing system",
 "简中（已核实）": "Simplified Chinese (verified)",
 "繁体中文": "Traditional Chinese",
 "日文": "Japanese",
 "韩文": "Korean",
 "拉丁字母": "Latin",
 "拉丁文": "Latin",
 "繁中": "Traditional Chinese",
 "字体分类": "Font category",
 "简体中文（已核实）": "Simplified Chinese (verified)",
 "东亚字体": "East Asian",
 "多文字字体": "Multiscript",
 "无衬线 / 界面": "Sans serif / UI",
 "衬线 / 阅读": "Serif / Reading",
 "展示 / 海报": "Display / Posters",
 "手写 / 书法": "Handwriting / Calligraphy",
 "等宽 / 编程": "Monospace / Code",
 "字号": "Font size",
 "正在载入字体目录…": "Loading the font catalog…",
 "重置": "Reset",
 "查看更多字体": "Show more fonts",
 "开启 JavaScript 即可比较字样，也可以查看": "Enable JavaScript to compare specimens, or browse the",
 "开源字体文件": "open-source font files",
 "搜字体、看字形，把喜欢的字体留在设备上。默认示例支持离线预览，不用先下载字体文件。": "Find fonts, inspect their letterforms, and save the ones you like. Default specimens are available offline without downloading the font first.",
 "字体筛选": "Font filters",
 "字体名或文件名": "Font or file name",
 "输入文字，在所有字体中预览": "Type text to preview it in every font",
 "重新加载字样": "Reload specimen",
 "加载字样…": "Loading specimen…",
 "当前浏览器不支持网页字样预览。": "This browser does not support web font previews.",
 "原版 TTF ↗": "Original TTF ↗",
 "OFL 许可 ↗": "OFL license ↗",
 "没有匹配的字体，换个名字或清除筛选试试。": "No matching fonts. Try a different name or clear the filters.",
 "字体目录暂时无法加载。": "The font catalog could not be loaded.",
 "可以前往": "Visit",
 "TokiFonts 开源字体目录": "the TokiFonts open-source catalog",
 "查看原版字体与许可，或刷新页面重试。": "for original fonts and licenses, or reload to try again.",
 "已从 GitHub 核对最新正式版。": "Latest stable releases checked against GitHub.",
 "部分版本暂未查到，保留已核对的信息。": "Some versions were unavailable. Previously verified details are shown.",
 "暂时无法查询 GitHub，显示上次核对的版本。": "GitHub is temporarily unavailable. Showing the last verified versions.",
 "下载 Android 版": "Download for Android",
 "下载 Windows 版": "Download for Windows",
 "TokiMusic 应用图标中的音符：": "The note in the TokiMusic app icon:",
 "。网站将原音符放入应用图标底板。": ". The original note is placed on the app icon background.",
 "TokiFonts、TokiNote 应用图标：": "TokiFonts and TokiNote app icons:",
 "。网站将应用安装包内的图标转为 SVG。": ". The app package icons were converted to SVG for this site.",
 "三款软件的功能卡使用原创示意图，不是应用截图。": "The feature cards use original illustrations, not app screenshots.",
 "旧版公告封面存档：背景插画由": "Archived announcement covers: background illustrations by",
 "绘制。原作：": ". Original works:",
 "。本站仅作公告配图，按卡片裁切展示，不提供素材下载。": ". The site uses cropped versions for announcement cards and does not distribute the original assets.",
 "TokiMusic、TokiNote 和 TokiFonts 的首屏标题使用「炙热的夏天炙热的你」，经授权用于本站。网页字体仅包含标题所需的字形；不提供完整字库下载。": "The TokiMusic, TokiNote, and TokiFonts hero titles use the licensed display typeface “炙热的夏天炙热的你.” The web font includes only the glyphs used in the titles; the full font is not offered for download.",
 "TokiFonts 0.1.14 新功能 · TokiPage": "What’s new in TokiFonts 0.1.14 · TokiPage",
 "更多开源字体，默认样字离线也能看。": "More open-source fonts, with offline default specimens.",
 "先看字长什么样，再决定要不要下": "See the font before downloading it",
 "这次加了 499 个开源字体家族，分成 8 类。断网时也能看默认字样；想打上自己的名字试试看，应用会临时缓存需要的字体。只有你手动点下载，原版 TTF 才会存到 Download/TokiFonts，授权信息在字体详情里。": "This release adds 499 open-source font families across eight categories. Default specimens work offline, and the app temporarily caches fonts when you try your own text. The original TTF is saved to Download/TokiFonts only when you choose Download. Licenses are shown in font details.",
 "文件名只记得一半，也能搜": "Search even if you remember only part of the filename",
 "在搜索里输一截文件名就会出联想，也可以用字体名和分类缩小范围。挑字体时，界面文字跟着手机的系统字体走，只有预览区域用你正在看的那款字。": "Type part of a filename for suggestions, or narrow the results by family and category. The app uses your phone’s system font for its interface and the selected typeface for the specimen.",
 "几个常用的地方也顺手改了": "A few everyday improvements",
 "底栏除了点按，现在也能按住滑过去切换。自动配置会优先显示像 Galaxy S24+ 这样的设备名，型号代码也还在。新的图文教程有自己的页面，入口标了 Beta；这版不包含 Root 和 KernelSU 教程。": "You can now press and slide across the bottom bar to switch views. Automatic setup shows the device name, such as Galaxy S24+, alongside its model code. Illustrated tutorials have a dedicated Beta page; Root and KernelSU guides are not included.",
 "TokiMusic 0.2.1 新功能 · TokiPage": "What’s new in TokiMusic 0.2.1 · TokiPage",
 "全屏播放器、逐字歌词，还有每月的音乐回忆。": "Full-screen playback, word-by-word lyrics, and monthly Music Memories.",
 "点开播放器，边听边看歌词": "Open the player and follow the lyrics",
 "点一下底部的小播放器，就能进去看全屏封面、播放进度和队列。这次也重新排了歌词：音源有逐字时间信息的歌，会跟着唱到的字亮起来；听日语歌时，还能把罗马音放大，跟唱方便一点。": "Tap the mini-player for full-screen artwork, playback progress and the queue. When a source supplies word timing, lyrics light up as each word is sung. You can also enlarge romanization on Japanese tracks to sing along more easily.",
 "找歌、逛歌单和切音源都更顺手": "Find songs, browse playlists and switch sources more easily",
 "首页、搜索、歌手和歌单详情都重新整理过，媒体库的列表也统一了间距和选中样式。网易云、QQ 音乐和洛雪脚本导入集中放在「我的 → 音源」，不用到处找；洛雪导入还是 Beta，「一起听」也还在测试。想回头听听这个月放得最多的歌，可以打开「音乐回忆」。": "Home, search, artist and playlist pages have been reorganized, and library lists now share spacing and selection styles. Find NetEase Cloud Music, QQ Music and LX script import under Me → Sources. LX import is in beta and Listen Together is still being tested. Open Music Memories for your most-played songs that month.",
 "从旧版过来，先别卸载": "Keep your existing installation when upgrading",
 "0.2.1 只发了 Android，需要 Android 16 或更新版本。它会和 0.2.0 或更早的版本并存，本地设置、听歌历史和应用私有下载不会自己搬过去。网易云和 QQ 的云端歌单，重新登录后还能找回来。": "Version 0.2.1 is Android-only and requires Android 16 or later. It installs alongside 0.2.0 or older versions; settings, listening history and private downloads do not migrate automatically. Sign back in to restore NetEase Cloud Music and QQ Music cloud playlists.",
 "TokiNote 0.4.0 即将推出 · TokiPage": "TokiNote 0.4.0 preview · TokiPage",
 "搜索、专注和文档查看，放回顺手的位置。": "Search, focus sessions, and document viewing where you need them.",
 "找笔记不用绕路了": "Find notes without taking the long way around",
 "想找以前写过的东西，点底部的搜索框就能开始搜。笔记和相册在首页顶部切换；分组和统计没删，想看时去设置里找。点头像打开「我的」，这版也把磨砂背景调清楚了，头像和资料卡不容易跟后面的内容混在一起。": "Start searching from the bottom search bar. Switch between notes and photos at the top of Home. Groups and statistics are still available under Settings. Tap your avatar to open Me; the updated backdrop separates your profile from what’s behind it.",
 "想专注一会儿，不一定要先设时间": "Start focusing without setting a timer first",
 "专注页把开始、暂停和继续分开了。临时有事就先暂停，回来接着计时；只想先做起来、不想给自己定个闹钟，也可以直接开始不定时专注。": "Focus now has separate Start, Pause and Resume actions. Pause if something comes up and pick up where you left off. You can also start an untimed session.",
 "Word 和 PDF 不用跳到别的应用看": "Read Word and PDF files without leaving TokiNote",
 "课堂讲义、会议纪要，手头常有几份 Word 要看。现在可以把 .docx 直接导进 TokiNote，不用在文档和笔记应用之间来回切。只想读就在里面看；想划重点、补上自己的想法，可以把文字另存成一条可编辑的笔记，原文件不动。收到 PDF 也一样能导入，在应用里直接翻页。这些功能已经可以在 Android 的 0.4.0 Beta 里试，正式版还没发布。": "Import a .docx file to read it in TokiNote, or save its text as an editable note without changing the original. You can also import a PDF and page through it in the app. Try these features in the Android 0.4.0 beta; the stable release isn’t out yet.",
 "TokiNote 0.3.9 正式发布 · TokiPage": "TokiNote 0.3.9 release · TokiPage",
 "TokiNote 0.3.9 正式版：Android 相册、手动结束专注，Windows 改用 EXE 安装包。": "TokiNote 0.3.9 stable: a photo album and manual focus endings on Android, plus a Windows EXE installer.",
 "照片集中到一个相册": "Find your note photos in one album",
 "笔记里放的照片，现在可以在相册里一起翻。打开相册功能后，就能从 Android 的底栏直接进去，不用先找回原来的笔记。": "Browse the photos you’ve added to notes together. Turn on the album feature to open it from the Android bottom bar without hunting for the original note.",
 "专注想提前结束，也不用等倒计时": "End a focus session whenever you need to",
 "手动结束时，可以自己决定这段时间要不要记进统计。点编辑页顶栏的标题，也能快速回到顶部。": "When you end a session manually, choose whether it counts in your statistics. You can also tap the editor title to jump back to the top.",
 "Windows 换成 EXE 安装包": "Windows moves to an EXE installer",
 "这版换了笔记图标，也让应用内更新检查能识别新的 EXE 安装包。": "This release refreshes the note icon and updates the in-app updater to recognize the new EXE installer.",
 "阿拉伯文": "Arabic",
 "希伯来文": "Hebrew",
 "天城文": "Devanagari",
 "泰文": "Thai",
 "孟加拉文": "Bengali",
 "泰卢固文": "Telugu",
 "高棉文": "Khmer",
 "僧伽罗文": "Sinhala",
 "泰米尔文": "Tamil",
 "古吉拉特文": "Gujarati",
 "格鲁吉亚文": "Georgian",
 "马拉雅拉姆文": "Malayalam",
 "越南语": "Vietnamese",
 "希腊文": "Greek",
 "西里尔": "Cyrillic",
 "首批简中": "Simplified Chinese"
}));
 const menu = document.querySelector("[data-toki-language]");
 if (!menu) return;
 const summary = menu.querySelector("summary");
 const label = menu.querySelector("[data-language-label]");
 const group = menu.querySelector(".toki-language-popover");
 const choices = Array.from(menu.querySelectorAll("button[data-locale]"));
  const surface = document.createElement("dialog");
 surface.className = "toki-language-dialog";
 surface.setAttribute("aria-labelledby","toki-language-dialog-title");
 surface.innerHTML = '<div class="toki-language-pane"><header class="toki-language-head"><h2 id="toki-language-dialog-title"></h2><button class="toki-language-close" type="button">×</button></header></div><div class="toki-language-search"><span aria-hidden="true" class="toki-language-search-icon"></span><input type="search" autocomplete="off" spellcheck="false"></div>';
 const title = surface.querySelector("h2");
 const search = surface.querySelector("input");
 const closeBtn = surface.querySelector(".toki-language-close");
 const empty = document.createElement("p");
 empty.className = "toki-language-empty";
 empty.hidden = true;
 empty.setAttribute("role","status");
 surface.querySelector(".toki-language-pane").append(group,empty);
 document.body.append(surface);
 summary.setAttribute("aria-haspopup","dialog");
 summary.setAttribute("aria-expanded","false");
 const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
 let closing = false;
 function closePicker(){
   if(!surface.open || closing) return;
   const finish = () => {
     if(!surface.open) return;
     surface.close();
     surface.classList.remove("is-closing");
     summary.setAttribute("aria-expanded","false");
     closing = false;
     summary.focus({preventScroll:true});
   };
   if(reduced.matches){finish();return;}
   closing = true;
   surface.classList.add("is-closing");
   surface.addEventListener("animationend",event=>{if(event.target===surface)finish();},{once:true});
   window.setTimeout(finish,220);
 }
 function filterPicker(){
   const query = search.value.trim().toLocaleLowerCase();
   let matches = 0;
   for(const b of choices){
     const names = b.dataset.locale==="en" ? "English 英语 英文" : "简体中文 中文 简中 simplified chinese";
     b.hidden = !names.toLocaleLowerCase().includes(query);
     if(!b.hidden)matches++;
   }
   empty.hidden = matches !== 0;
 }
 summary.addEventListener("click",event=>{
   event.preventDefault();
   if(surface.open){closePicker();return;}
   search.value = "";
   filterPicker();
   surface.showModal();
   summary.setAttribute("aria-expanded","true");
   closeBtn.focus({preventScroll:true});
 });
 closeBtn.addEventListener("click",closePicker);
 surface.addEventListener("cancel",event=>{event.preventDefault();closePicker();});
 surface.addEventListener("click",event=>{if(event.target===surface)closePicker();});
 search.addEventListener("input",filterPicker);
 const memo = new WeakMap(), attributeMemo = new WeakMap();
 const dataKey = "tokipage.locale";
 const excluded = "script,style,template,pre,code,svg,.font-sample,[data-toki-language],.toki-language-dialog,[contenteditable=true]";
 const attrs = ["aria-label","placeholder","title","alt"];
 const asEN = new Intl.NumberFormat("en");
 let locale = "zh-CN", observer;
 try { if (localStorage.getItem(dataKey)==="en") locale="en"; } catch (_) {}
 function en(source) {
   const trimmed = source.trim();
   let target = dictionary.get(trimmed), m;
   if (target === undefined) {
     if ((m = trimmed.match(/^([\d,]+) 个字体家族 · ([\d,]+) 个已显示$/))) target = m[1] + " font families · " + m[2] + " shown";
     else if ((m = trimmed.match(/^显示 (\d+) 条公告$/))) target = "Showing " + m[1] + (m[1] === "1" ? " announcement" : " announcements");
     else if ((m = trimmed.match(/^(\d+) 个结果$/))) target = m[1] + (m[1] === "1" ? " result" : " results");
     else if ((m = trimmed.match(/^([\d,]+) 次$/))) target = asEN.format(Number(m[1].replace(/,/g,""))) + " views";
     else if (trimmed.startsWith("最近 30 天 · 更新于 ")) target = "Last 30 days · Updated " + trimmed.slice("最近 30 天 · 更新于 ".length) + " (Shanghai time)";
     else if (trimmed.includes(" · ")) {
       const parts = trimmed.split(" · ");
       const next = parts.map(part => dictionary.get(part) || part);
       if (next.some((part,index)=>part !== parts[index])) target = next.join(" · ");
     }
   }
   return target === undefined ? source : source.replace(trimmed,target);
 }
 function textNode(node) {
   if (!node.parentElement || node.parentElement.closest(excluded)) return;
   const prior = memo.get(node);
   const source = prior && prior.rendered === node.nodeValue ? prior.source : node.nodeValue;
   if (typeof source !== "string" || (!prior && !/[\u3400-\u9fff]/.test(source))) return;
   const rendered = locale === "en" ? en(source) : source;
   memo.set(node,{source,rendered});
   if (node.nodeValue !== rendered) node.nodeValue = rendered;
 }
 function element(node) {
   if (node.nodeType !== Node.ELEMENT_NODE || node.closest(excluded)) return;
   let memory = attributeMemo.get(node);
   const names = node.matches('meta[name="description"]') ? ["content"] : attrs;
   for (const name of names) {
     if (!node.hasAttribute(name)) continue;
     const v = node.getAttribute(name), p = memory?.get(name);
     const source = p && p.rendered === v ? p.source : v;
     if (!p && !/[\u3400-\u9fff]/.test(source)) continue;
     const rendered = locale === "en" ? en(source) : source;
     if (!memory) { memory = new Map(); attributeMemo.set(node,memory); }
     memory.set(name,{source,rendered});
     if (v !== rendered) node.setAttribute(name,rendered);
   }
 }
 function subtree(root) {
   if (root.nodeType === Node.TEXT_NODE) { textNode(root); return; }
   if (root.nodeType !== Node.ELEMENT_NODE || root.closest(excluded)) return;
   element(root);
   const walker = document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
   for (let n = walker.nextNode(); n; n = walker.nextNode()) {
     if (n.nodeType === Node.TEXT_NODE) textNode(n); else element(n);
   }
 }
 function watch() {
   observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attrs,"content"]});
 }
 function select(next) {
   observer?.disconnect();
   locale = next;
   document.documentElement.lang = locale;
   label.textContent = locale === "en" ? "English" : "简体中文";
   summary.setAttribute("aria-label",locale === "en" ? "Language: English" : "语言：简体中文");
   group.setAttribute("aria-label",locale === "en" ? "Language" : "语言");
   title.textContent = locale === "en" ? "Choose a language" : "输入语言";
   search.placeholder = locale === "en" ? "Search" : "搜索";
   search.setAttribute("aria-label",locale === "en" ? "Search languages" : "搜索语言");
   closeBtn.setAttribute("aria-label",locale === "en" ? "Close" : "关闭");
   empty.textContent = locale === "en" ? "No languages found" : "没有匹配的语言";
   for(const button of choices) {
     const code = button.dataset.locale;
     button.setAttribute("aria-pressed",String(code === locale));
     button.textContent = code === "en" ? (locale === "en" ? "English" : "English · 英语") : (locale === "en" ? "简体中文 · Simplified Chinese" : "简体中文");
   }
   subtree(document.documentElement);
   watch();
 }
 observer = new MutationObserver(records => {
   observer.disconnect();
   for(const rec of records) {
     if(rec.type === "characterData") textNode(rec.target);
     else if(rec.type === "attributes") element(rec.target);
     else rec.addedNodes.forEach(subtree);
   }
   watch();
 });
 for(const button of choices) button.addEventListener("click",() => {
   try { localStorage.setItem(dataKey,button.dataset.locale); } catch (_) {}
   select(button.dataset.locale);
   closePicker();
 });

 select(locale);
})();