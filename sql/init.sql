-- 练习二：任务表建表 SQL
-- 在 Supabase 项目左侧 SQL Editor → New query 中粘贴后点击 Run。

-- 1. 创建任务表
create table if not exists tasks (
  id          bigint generated always as identity primary key,
  title       text        not null,
  priority    text        not null default '中' check (priority in ('高', '中', '低')),
  done        boolean     not null default false,
  created_at  timestamptz not null default now()
);

-- 2. 开启行级安全（RLS）
alter table tasks enable row level security;

-- 3. 允许匿名（anon）读写：课堂项目默认开放，方便多人共享数据
drop policy if exists "allow anonymous read"   on tasks;
drop policy if exists "allow anonymous insert" on tasks;
drop policy if exists "allow anonymous update" on tasks;
drop policy if exists "allow anonymous delete" on tasks;

create policy "allow anonymous read"   on tasks for select using (true);
create policy "allow anonymous insert" on tasks for insert with check (true);
create policy "allow anonymous update" on tasks for update using (true);
create policy "allow anonymous delete" on tasks for delete using (true);
