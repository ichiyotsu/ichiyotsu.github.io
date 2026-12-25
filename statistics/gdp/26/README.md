# 2026 城市 GDP
静态网页；入口 /statistics/ → /statistics/gdp/ → /statistics/gdp/26/。
data.json 为唯一资料源，由整理者逐条核对原始统计资料后填写；空值保持 null，不能用 0 或估算值代替。只收录地级市、直辖市。
每条 {name,province,kind,gdp,growth,source:{url,title,date,type}|null}；GDP 亿元，增速同比实际百分比。annualAvailable=false 时所有全年城市值待核实，未来确认全年后，逐条填写 annual:{gdp,growth,source} 且设置 annualAvailable=true。排名在同一统计期所有核实值中计算；同值并列，缺失值不参与。
省份覆盖图块按行政名称排列，不是地图，不描绘边界。附自然资源部标准地图服务系统链接。
测试：node dashboard.test.cjs。实际发布前应提供真实资料与完整城市名录；fixture 仅用于测试。设计参考 GitTool 收录的 Fanch-hui/Apple-design：语义分组、数字对齐、44px 触控尺寸、滚动与焦点、宽窄屏适配，未复用其品牌素材。
