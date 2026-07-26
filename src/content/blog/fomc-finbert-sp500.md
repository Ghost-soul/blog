---
title: "FOMC 会议纪要、FinBERT 与标普 500"
description: "一次金融文本研究的完整路径：采集、清洗、情绪量化与相关性分析。"
publishedAt: 2026-03-21
category: "研究笔记"
tags: ["FinBERT", "FOMC", "NLP"]
readTime: 7
featured: false
draft: false
---

宏观文本并不直接等于交易信号。研究从 Scrapy 分布式采集开始，经过文本清理，再由 FinBERT 提取情绪特征，并与标普 500 的季度表现进行对照。

## 相关不等于因果

会议纪要往往是经济环境的滞后描述，市场也可能提前定价。因此结果更适合帮助解释市场状态，而不是单独驱动交易。严谨的时间切分与稳健性检验，是这类研究可信度的核心。
