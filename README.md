# dsh-admin-link

在 DSH Web 前端的侧边栏底部加一个「管理后台」入口，点一下就在当前标签页打开当前站点的 `/admin` 管理后台，不用再手动往地址栏里输地址。

![侧边栏底部入口](docs/preview.png)

## 效果

- 侧边栏左下角、「设置 / 更多」那一行的正上方，多出一行「管理后台」，带一个小图标。
- 侧边栏收起成窄条时，只保留图标，悬停有提示文字。
- 点击后在当前标签页跳转，地址规则是**当前站点根地址加 `/admin`**。例如打开 `https://dsh.675599.xyz:50474/` 时，点击后跳 `https://dsh.675599.xyz:50474/admin`。
- 界面文字跟随 DSH 的语言设置，内置中文、英文、日文、西班牙文、法文、德文、俄文、葡萄牙文。

## 工作方式

这是一个 Client UI 插件（bundle），没有宿主侧逻辑，也没有任何第三方运行时依赖，React 来自浏览器自带的模块表。

- 注册位置是 DSH 官方留出的侧边栏插槽 `sidebar.footer.action`（列表型插槽，作用域为整个根界面），也就是「设置」旁边那一排自定义动作的官方扩展点。
- 按钮的样式沿用侧边栏行的高度和主题变量（悬停背景、圆角、字色都取自主题），窄条模式下自动切换为 36×36 的图标按钮。
- 多语言通过客户端 locale 服务注册 `adminLink` 命名空间提供；插件在插件管理页显示的标题和描述来自 `locale/en.json` 与 `locale/zh.json`。

需要说明的一点：左下角那个「更多」弹出菜单（设置 / 意见反馈 / 登录）是 DSH 内置写死的，没有开放扩展插槽，插件无法往里追加条目，因此入口放在它正上方一行，视觉上与它连成一体。

## 安装

1. 打开 DSH Web 的「插件」页面。
2. 点「添加插件」，选择本目录（本地目录安装会直接链接该目录）。
3. 安装完成后刷新页面，侧边栏底部即出现「管理后台」。

也可以由 Agent 通过 `plugin_manager` 的 `install_bundle` 动作安装，目标为本目录的绝对路径。

停用或卸载：在插件管理页把对应行关掉，或删除该 bundle。

## 限制

- 目标地址固定为「当前 origin + `/admin`」。如果 DSH 部署在某个子路径下（例如 `https://example.com/dsh/`），本插件不会保留子路径，需要自行修改 `client.js` 里的 `adminConsoleUrl`。
- 跳转会离开当前页面，原来的会话页留在浏览器历史里，可用后退返回。
- 不检查 `/admin` 是否存在；若该路径没有部署后台，会看到站点的 404 页。

## 目录结构

```text
package.json      包清单：导出、files、dsh.bundle 与 dsh.client 声明
cordis.patch.yml  bundle 补丁：插入 admin-link 插件行
index.js          宿主半：空 apply，渲染全部在客户端
client.js         客户端半：注册侧边栏动作、样式与多语言
icon.svg          插件管理页图标
locale/en.json    插件管理页的英文标题与描述
locale/zh.json    插件管理页的中文标题与描述
docs/DETAIL.md    插件详情页文档
docs/preview.png  本文档的入口截图
```

## 二次开发

- 改按钮文字或提示：改 `client.js` 里 `DICTS` 中对应语言的 `label` / `tooltip`。
- 改跳转地址：改 `client.js` 里的 `adminConsoleUrl`。
- 改图标：替换 `icon.svg`，或改 `client.js` 中按钮内的内联 SVG。
- 已安装的页面会通过 Client HMR 收到 `client.js` 的改动；若没生效，刷新一次页面即可。

## 许可

以 GNU Affero General Public License v3.0（AGPL-3.0）发布，全文见仓库根目录的 [LICENSE](LICENSE)。

按 AGPL-3.0 的要求：分发或基于它提供网络服务时，须保留本许可与版权说明，并向使用者提供完整源码（包括对应的修改版本）。
