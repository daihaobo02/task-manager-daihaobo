// 练习二：智能任务管理系统（Node.js + Express + Supabase）
// 运行：npm install 后执行 npm start，浏览器访问 http://localhost:3000
// 密钥优先从环境变量读取；本地也可直接在下面的占位处填入自己的 Supabase 信息。

const express = require('express');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Supabase 配置 =====
// 方式一（推荐）：在 .env 或 Vercel Environment Variables 中配置
//   SUPABASE_URL        你的 Project URL（https://xxxx.supabase.co）
//   SUPABASE_ANON_KEY   你的 anon public key（eyJ 开头的一长串）
// 方式二：把下面两个占位字符串直接替换成自己的信息
const SUPABASE_URL = process.env.SUPABASE_URL || '在这里填你的 Project URL';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '在这里填你的 anon public key';

// 懒加载客户端：未配置合法 URL 时不让服务崩溃，静态页面仍可打开
let supabase = null;
function getClient() {
  if (supabase) return supabase;
  if (!/^https?:\/\//i.test(SUPABASE_URL)) {
    throw new Error('尚未配置 Supabase：请在环境变量或 server.js 中填入 SUPABASE_URL 和 SUPABASE_ANON_KEY');
  }
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return supabase;
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 获取任务列表（按创建时间倒序）
app.get('/api/tasks', async (req, res) => {
  try {
    const sb = getClient();
    const { data, error } = await sb
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

// 新增任务
app.post('/api/tasks', async (req, res) => {
  const { title, priority } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: '任务标题不能为空' });
  }
  const validPriority = ['高', '中', '低'].includes(priority) ? priority : '中';

  try {
    const sb = getClient();
    const { data, error } = await sb
      .from('tasks')
      .insert({ title: String(title).trim(), priority: validPriority })
      .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

// 切换完成 / 未完成
app.patch('/api/tasks/:id', async (req, res) => {
  const { done } = req.body || {};
  try {
    const sb = getClient();
    const { data, error } = await sb
      .from('tasks')
      .update({ done: Boolean(done) })
      .eq('id', req.params.id)
      .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

// 删除任务
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const sb = getClient();
    const { error } = await sb
      .from('tasks')
      .delete()
      .eq('id', req.params.id);

    if (error) return res.status(500).json({ error: error.message });
    res.json({ ok: true });
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`任务管理系统已启动：http://localhost:${PORT}`);
});

// 供 Vercel 作为 Serverless 函数导出
module.exports = app;
