-- プログラミング言語テーブル
CREATE TABLE IF NOT EXISTS languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- チャプターテーブル
CREATE TABLE IF NOT EXISTS chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language_id UUID REFERENCES languages(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- レッスンテーブル
CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description_content TEXT, -- 説明文 (Markdown)
  practice_content TEXT,    -- 演習の指示
  starter_code TEXT,       -- 初期コード
  solution_code TEXT,      -- 正解コード (簡易的な文字列一致用)
  "order" INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ユーザー進捗テーブル
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL, -- Supabase Authのuser ID
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'in_progress', -- 'in_progress', 'completed'
  completed_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, lesson_id)
);

-- RLS (Row Level Security) の設定
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- 読み取り権限（全員）
CREATE POLICY "Allow public read on languages" ON languages FOR SELECT USING (true);
CREATE POLICY "Allow public read on chapters" ON chapters FOR SELECT USING (true);
CREATE POLICY "Allow public read on lessons" ON lessons FOR SELECT USING (true);

-- 進捗の書き込み制限（本人のみ）
CREATE POLICY "Allow users to manage their own progress" ON user_progress
  FOR ALL USING (auth.uid() = user_id);

-- 初期データのサンプル（JavaScript）
-- 注: language_id や chapter_id は実際のものに置き換える必要があります。
