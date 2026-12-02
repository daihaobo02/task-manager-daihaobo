# 练习二：智能任务管理系统（Node.js + Express + Supabase）

## 项目文件

```
task-manager/
├── server.js            # Express 服务器：提供 API 并托管前端页面
├── package.json         # 依赖清单（express、@supabase/supabase-js）
├── vercel.json          # Vercel 部署配置
├── .env.example         # 环境变量样例（复制为 .env 后填写）
├── sql/init.sql         # 建表 + 匿名读写 RLS 策略
└── public/
    └── index.html       # 前端页面（中文界面）
```

## 功能

- 输入框 + 优先级下拉（高 / 中 / 低）添加任务
- 任务列表显示标题、优先级、完成状态、创建时间
- 每条任务有“标记完成 / 撤销完成”切换按钮和“删除”按钮
- 按优先级筛选（全部 / 高 / 中 / 低）
- 任务按创建时间倒序显示，已完成任务加删除线
- 顶部统计：总任务数、已完成数、完成率

## 第一步：注册 Supabase 并创建项目

1. 打开 https://supabase.com → Sign Up（可用 GitHub 账号登录）。
2. 点击 New Project：
   - Name：`task-manager-你的名字`
   - Database Password：点 Generate 生成并复制保存
   - Region：选 Singapore（新加坡）
3. 等待约 2 分钟项目创建完成。

## 第二步：创建数据表

1. 进入项目 → 左侧菜单 SQL Editor → New query。
2. 打开本项目 `sql/init.sql`，把里面的 SQL 全部粘贴进去 → 点击 Run。
3. 看到 “Success. No rows returned” 即成功；左侧 Table Editor 中能看到 `tasks` 表。

表字段：`id`（主键）、`title`（任务标题）、`priority`（优先级：高/中/低）、`done`（是否完成）、`created_at`（创建时间）。

## 第三步：获取并填入 Supabase 密钥

1. Supabase 项目 → 左侧 Project Settings（齿轮图标）→ API，复制两项：
   - Project URL（`https://xxxx.supabase.co`）
   - anon public key（`eyJ` 开头的一长串）
2. 两种填法任选其一：
   - **环境变量（推荐）**：复制 `.env.example` 为 `.env`，填入两项；或在 Vercel 的 Environment Variables 中添加 `SUPABASE_URL`、`SUPABASE_ANON_KEY`。
   - **直接写进代码**：打开 `server.js`，把 `SUPABASE_URL`、`SUPABASE_ANON_KEY` 两行的占位字符串替换成自己的信息。

> 若页面读写时报 “row-level security” 相关错误，说明 RLS 策略未生效，重新执行一次 `sql/init.sql` 中的策略部分即可。

## 第四步：本地运行

```bash
npm install
npm start
```

浏览器打开 http://localhost:3000 ，添加几条任务验证：能添加、能切换完成、能删除、能按优先级筛选。

## 第五步：推送 GitHub + Vercel 部署

1. GitHub 新建仓库：右上角 “+” → New repository，仓库名填 `task-manager-你的名字`，选 **Public**，不勾选 README，Create repository。
2. 在本项目文件夹终端执行（地址换成自己的）：

```bash
git init
git add .
git commit -m "练习二：智能任务管理系统"
git branch -M main
git remote add origin https://github.com/你的用户名/task-manager-你的名字.git
git push -u origin main
```

3. Vercel → Add New → Project → Import 该仓库：
   - Framework 选 **Other**；
   - 若采用环境变量方式，在 Environment Variables 里添加 `SUPABASE_URL`、`SUPABASE_ANON_KEY`；
   - 点击 Deploy，等待约 2 分钟，得到 `task-manager-xxx.vercel.app` 网址。
4. 用手机或另一台设备打开该网址，能添加任务并看到彼此的数据，即说明云端全栈应用跑通。

## 验收提交

- [ ] GitHub 仓库中能看到完整代码
- [ ] Vercel 网址公网可访问，增删改查正常
- 提交：Vercel 网址 + GitHub 仓库地址 + 一句心得（向 AI 提问几次？改了哪些提示词？）

## 拓展挑战（学有余力）

- 环境变量：密钥已按环境变量方式预留，可练习“密钥不进代码库”的规范做法。
- 美化：可继续让 AI 增加深色模式等。
- 账号系统：研究 Supabase Auth，实现“登录后才能看自己的任务”。
