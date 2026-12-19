# 尤里的复仇国家与单位 MOD

`index.ts` 导出 `expansion` 和地图来源，标识 `ww:yr`，依赖 `ww:ra2` 与 `ww:yr-mechanics`。`simulation.json` 对单位、武器、玩法等进行增量覆盖。`maps/index.json` 保留世仇、酷热干旱、城市商业区。工作区从私有 `assets/yr/logic` 读取地图正文，画面资源由 `assets/yr` 提供。

在父目录执行 `npm run simulate -- yr bldfeud 600`。新增补丁应声明预期的被覆盖层，勿直接更改原版已有值。只迁移本库不能组成完整版本。

## 构建与迁移

包名 `@ra2remake/yr`。声明的运行和类型依赖包括 `@ra2remake/engine`、`@ra2remake/yr-mechanics`、`@ra2remake/ra2`。使用 Node.js 22 以上版本和 npm。多库工作区先在根目录执行 `npm ci` 和 `npm run build`。单独迁移时保留源码层级，将内部依赖按包名放入目标 npm workspace，先构建依赖，再在本库运行 `npm run build`。`dist` 提供 ESM，导入路径使用 `.js`。

本库有独立的 Git 历史，允许通过 npm 发布代码和规则，官方地图正文与媒体不进入发布包。迁移时核对依赖版本和本地资源，发布前检查授权及 `npm pack --dry-run` 清单。
