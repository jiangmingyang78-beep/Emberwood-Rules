# Emberwood Rules · 探索模式第一阶段审查

《余烬林》独立设计与验证项目。世界自行演化，玩家通过观察、预测与行动改变局势。用少量可组合规则支撑这种体验。Tidal v8 冻结为研究基线。本项目不含游戏源码、存档、第三方源码或用户仓库历史，不能替代 v8 归档，也不修改原有玩法。

**建议先修远方更新排班。** 三个种子各推进 864 步，初始陆地中有 50.97%–52.74% 没有进入植被和腐解的地表更新集合。另有水深口径冲突，三个种子各取一个有水的候选格，调试点火均成功。先让时间、环境读数和库存可信，再验证湿草阻火、深水封路、退水觅食是否能改变玩家路线。

## 阅读顺序

1. [系统复杂度审查](audit/01-复杂度审查.md) 含两个复现问题、十个风险及旧基线适用范围。
2. [现有系统取舍](audit/02-取舍清单.md) 含 5 项保留、4 项简化、6 项合并、5 项暂停新增。
3. [GitHub 源码对照](audit/03-GitHub.md) 含 13 个项目、17 个文件、20 个源码位置。[机器索引](evidence/github.json) 记录提交和原始文件 SHA-256。引用用于比较，未复制实现。后续如需移植应逐仓核对授权。
4. [开发方案](docs/开发方案.md) 覆盖阶段二至五的依赖、数据归属、冲突处理、回退与验收。下一次只做 2.1。
5. [开发价值筛选标准](docs/开发价值筛选标准.md) 配合 [示例评分](examples/decisions.csv) 和 [提案模板](templates/提案.md) 使用。

## 独立验证

解压后进入 Emberwood-Rules 目录。Python 3.9 以上无需安装依赖。此命令核对内部链接、三份观测记录、引文索引和评分数字，默认不联网、不运行游戏。

```sh
python3 tools/check.py
```

若有独立缓存的外部源码，可给命令追加缓存目录参数。文件按仓库短名、下划线、文件原名拼接，例如 Mindustry_Puddles.java。检查器同时校验完整文件摘要和行号范围。

### 可选复现 Tidal v8

单独保存原始 Tidal-Lab.zip，SHA-256 为
`09cf572ecc69b3c55feb0f5db13691c82edc1480a7fe814d6960902a38bb12a9`。
在隔离位置解压到同级目录 tidal-v8，确保 valley.js 位于其根目录。实测 Node 24.24.0、Three 0.170.0。仅在该副本安装依赖。探针只在内存中运行，标准输出为 JSON。

```sh
(cd ../tidal-v8 && npm ci --omit=dev --ignore-scripts)
for seed in 6047 1788740518 1485856461
do
  node tools/probe.mjs ../tidal-v8 "$seed" > "$seed.recheck.json" || exit 1
  diff -u "evidence/$seed.json" "$seed.recheck.json"
done
```

探针先隔离轮询，再运行完整群落。每个世界 864 步后单次人工点火并观察 30 步。maxError 每 30 步采样至第 864 步。跨运行时浮点差异需结合数值审阅。探针用于复现旧版问题，含漏算存在性断言。修复版要另写正向测试，不能替换这三份基线。排班建议仅验证数学覆盖，未实施进游戏。长测、成本和玩法对照均见方案中的后续计划。

## 提交至独立 GitHub 项目

只在新解压目录执行。先确认 git rev-parse --show-toplevel 未指向任何已有仓库。压缩包不含 .git，首次提交会创建自己的历史。可在 GitHub 新建一个空仓库，上传本目录内文件，或使用以下命令并替换远程地址。

```sh
git init -b main
git add README.md audit docs evidence examples templates tools
git commit -m "Audit Tidal v8 and define composable exploration rules"
git remote add origin https://github.com/YOUR_ACCOUNT/Emberwood-Rules.git
git push -u origin main
```

不得把现有游戏仓库作为远程。请保留 v8 原包作为单独的私有研究资料。
