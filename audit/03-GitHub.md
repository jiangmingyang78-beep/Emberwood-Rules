# GitHub 游戏源码对照

筛选依据为可定位的规则入口、状态更新或移动决策。前半覆盖材料和环境交互，后半包含远方世界与策略游戏的通用子系统。采用范围是设计建议，不按星数排名，不声称这些游戏采用同一种架构。表中每条直达所读提交的具体行。未引入第三方源码、资产或运行依赖。

| 项目和源码 | 实际机制 | 在探索模式中如何用 | 应避开的代价 |
|---|---|---|---|
| [The-Powder-Toy · FIRE.cpp 302–309](https://github.com/The-Powder-Toy/The-Powder-Toy/blob/302ef02aa7712f4da5b6621a82f8249c96b92913/src/simulation/elements/FIRE.cpp#L302-L309) | 火读取目标材料可燃性，局部存在特例 | 将可燃性放进材料模板，热源不写物种名单 | 不移植粒子更新率或概率 |
| [The-Powder-Toy · WATR.cpp 38–45](https://github.com/The-Powder-Toy/The-Powder-Toy/blob/302ef02aa7712f4da5b6621a82f8249c96b92913/src/simulation/elements/WATR.cpp#L38-L45) | 材料携带相变阈值和目标态 | 阈值与执行器分开，未来接季节冰面 | 不在首批做热力学 |
| [Mindustry · Puddles.java 116–138](https://github.com/Anuken/Mindustry/blob/40da0047a1b78bd11d384ca5ea82e5722b84e0b5/core/src/mindustry/entities/Puddles.java#L116-L138) | 同一接触入口处理液体可燃性、温度与自定义反应 | 先匹配热与湿，再按需放行个别特例 | 蒸汽特效不作为水量来源 |
| [Mindustry · FireComp.java 60–79](https://github.com/Anuken/Mindustry/blob/40da0047a1b78bd11d384ca5ea82e5722b84e0b5/core/src/mindustry/entities/comp/FireComp.java#L60-L79) | 合并地块与液体可燃性 | 同一查询同时读取枯草与表层水 | 禁止两个模块各自扣一次燃料 |
| [shattered-pixel-dungeon · Blob.java 117–136](https://github.com/00-Evan/shattered-pixel-dungeon/blob/f04c9b092c9ebd8f7b2bb1e23fc67c30a39c3200/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/actors/blobs/Blob.java#L117-L136) | 限定更新区域并交换当前、下一状态 | 活动火带使用读写分离，提交后更新通行缓存 | 大地图避免每种元素双份全图数组 |
| [shattered-pixel-dungeon · Fire.java 41–90](https://github.com/00-Evan/shattered-pixel-dungeon/blob/f04c9b092c9ebd8f7b2bb1e23fc67c30a39c3200/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/actors/blobs/Fire.java#L41-L90) | 可燃格、冻结区互斥和局部扩散 | 水与火的优先顺序写成冲突测试 | 不依赖画面是否可见 |
| [minetest_game · init.lua 267–306](https://github.com/luanti-org/minetest_game/blob/2617ea9081882955f16a98bb0298fab656e351eb/mods/fire/init.lua#L267-L306) | 节点组查询可燃邻居并触发反应 | 增加芦苇只需材料标签及属性 | 不为每类植物启动独立轮询 |
| [sandboxels · index.html 14811–14842](https://github.com/R74nCom/sandboxels/blob/e0e986b5299062a02b96d7c63b988f9c2e8f9ece/index.html#L14811-L14842) | 接触双方按温度、燃烧等条件匹配反应 | 用于少数特殊材料组合的开放入口 | 不穷举所有材料对，不沿用无种子随机 |
| [BrogueCE · Time.c 1190–1249](https://github.com/tmewett/BrogueCE/blob/6a28a1e045ffc50e74ed68bbecb75144208bbb42/src/brogue/Time.c#L1190-L1249) | 多地形层共同决定暴露、灭火优先级和状态转移 | 同格水、草、落叶按明确优先级求值 | 渲染层级不作为物理优先级 |
| [Cataclysm-DDA · scent_map.cpp 198–245](https://github.com/CleverRaven/Cataclysm-DDA/blob/c8dcaf5826ff960c757917331dc077e885fd3c36/src/scent_map.cpp#L198-L245) | 邻格扩散考虑地形阻隔 | 气味场复用风向、通透度与衰减 | 先做局部稀疏传播，不建全图每物种一层 |
| [Cataclysm-DDA · field.cpp 96–115](https://github.com/CleverRaven/Cataclysm-DDA/blob/c8dcaf5826ff960c757917331dc077e885fd3c36/src/field.cpp#L96-L115) | 场记录年龄与衰减时机 | 湿痕和气味只保存强度与时间戳 | 指数衰减不直接代替所有生长过程 |
| [veloren · lib.rs 40–59](https://github.com/veloren/veloren/blob/7534cf6630c8a670aa5b5e21090ec59cd4479d25/rtsim/src/lib.rs#L40-L59) | 远方可降频，持久状态简洁，更新处理不同时间间隔 | 每个远方批次记录上次结算步，休眠后按经过时间推进 | 不把镜头当唤醒条件 |
| [veloren · lib.rs 190–211](https://github.com/veloren/veloren/blob/7534cf6630c8a670aa5b5e21090ec59cd4479d25/rtsim/src/lib.rs#L190-L211) | 通过注册规则组织模拟 | 模块由明确清单启用，按阶段调用 | 当前规模不引入通用插件运行时 |
| [Thrive · ProcessSystem.cs 1469–1508](https://github.com/Revolutionary-Games/Thrive/blob/30161e867840151b90abb8129fb33ac26b6298a8/src/microbe_stage/systems/ProcessSystem.cs#L1469-L1508) | 过程先检查输入库存并记录限制项 | 争用燃料时先保留可用数量并提供失败原因 | 不照搬分子过程网络 |
| [Thrive · ProcessSystem.cs 1589–1605](https://github.com/Revolutionary-Games/Thrive/blob/30161e867840151b90abb8129fb33ac26b6298a8/src/microbe_stage/systems/ProcessSystem.cs#L1589-L1605) | 实际消费输入资源 | 提交阶段只按批准量扣库存 | 环境指数不作为可扣资源 |
| [OpenRA · Locomotor.cs 84–103](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Common/Traits/World/Locomotor.cs#L84-L103) | 地形速度与寻路代价可分开配置 | 鹿、水獭、鹰共享格子事实，使用不同代价函数 | 不能用动画速度扣回合行动力 |
| [OpenRA · Locomotor.cs 138–180](https://github.com/OpenRA/OpenRA/blob/858393b16c9510b799ed183bdbea8d15aadd420f/OpenRA.Mods.Common/Traits/World/Locomotor.cs#L138-L180) | 代价变化通知和不可达判断 | 洪峰淹没后只使涉及该处的路线失效 | 不为每次波纹重算路径 |
| [wesnoth · movetype.cpp 795–808](https://github.com/wesnoth/wesnoth/blob/a57a92f81c018871f16e26c1ab1528a42e99abb0/src/movetype.cpp#L795-L808) | 移动、视野及其他地形代价分别配置 | 鹰的侦察视野和飞行消耗分离 | 不把能看见等同于能到达 |
| [Unciv · UniqueTriggerActivation.kt 38–80](https://github.com/yairm210/Unciv/blob/d7168be161c2d98be4d102d14f852e6ea7d45ab0/core/src/com/unciv/models/ruleset/unique/UniqueTriggerActivation.kt#L38-L80) | 城市、单位等入口提供上下文，交给共同效果触发逻辑 | 点火工具、雷击、邻火提交同型热输入 | 例外脚本不持有世界写权限 |
| [stratagus · pathfinder.cpp 434–475](https://github.com/Wargus/stratagus/blob/f9e030b2c7d22c5b5289d957d4e8ffb55dff5135/src/pathfinder/pathfinder.cpp#L434-L475) | 使用缓存路径并在目标或通行条件改变时更新 | 迁徙、行动路线共享失效原因 | 避免重算全体动物路径 |
