# 2026 城市 GDP
静态网页；入口 /statistics/ → /statistics/gdp/ → /statistics/gdp/26/。
data.json 为唯一资料源，由整理者逐条核对原始统计资料后填写；空值保持 null，不能用 0 或估算值代替。只收录地级市、直辖市。
每条 {name,province,kind,gdp,growth,source:{url,title,date,type}|null}；GDP 亿元，增速同比实际百分比。annualAvailable=false 时所有全年城市值待核实，未来确认全年后，逐条填写 annual:{gdp,growth,source} 且设置 annualAvailable=true。排名在同一统计期所有核实值中计算；同值并列，缺失值不参与。
省份覆盖图块按行政名称排列，不是地图，不描绘边界。附自然资源部标准地图服务系统链接。
测试：node dashboard.test.cjs。实际发布前应提供真实资料与完整城市名录；fixture 仅用于测试。设计参考 GitTool 收录的 Fanch-hui/Apple-design：语义分组、数字对齐、44px 触控尺寸、滚动与焦点、宽窄屏适配，未复用其品牌素材。

## 指标扩展
每个城市可选 previousGdp:{value,period:"2025年前三季度",source}、population:{value,period:"2025年末常住人口",source}、perCapitaGdp:{value,period:"2025年全年",source}。所有来源需可追溯；日期未核实允许 null。增量仅当同一统计期有两个已核实GDP值时按2026当期减2025同期（现价亿元）；不以实际增速倒推。常住人口：万人；人均GDP：元/人，单独标记2025参考期，不以2026季度GDP与2025人口混算。2026全年记录若有2025全年同期数据可提供 annual.previousGdp。人口/人均GDP参考资料在年度切换时保持独立。
