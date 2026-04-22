'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { BookOpen, Code, CheckCircle, ArrowLeft, ArrowRight, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

// Mock lesson data
const MOCK_LESSON = {
  id: 'l1',
  title: 'はじめの一歩 (Hello World)',
  description: `
    ## プログラミングの第一歩
    
    プログラミング学習の最初の一歩は、画面に「Hello World」と表示させることです。
    JavaScriptでは、\`console.log()\` という関数を使って情報を出力します。
    
    \`\`\`javascript
    console.log("Hello World");
    \`\`\`
    
    括弧の中にある文字列が、コンソール（実行結果画面）に出力されます。
  `,
  practice_instruction: 'console.log("Hello World"); と書いて、画面にHello Worldを出力してみましょう。',
  starter_code: '// ここに書いてください\n',
  solution_code: 'console.log("Hello World");',
};

export default function LessonPage() {
  const { slug, lessonId } = useParams();
  const router = useRouter();
  const [code, setCode] = useState(MOCK_LESSON.starter_code);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleCheck = async () => {
    // 簡易的な文字列一致による判定
    const cleanCode = code.trim().replace(/\/\/.*/g, '').trim();
    const cleanSolution = MOCK_LESSON.solution_code.trim();
    
    if (cleanCode === cleanSolution) {
      setIsCorrect(true);
      
      // Supabaseに進捗を保存
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user && lessonId) {
        try {
          await supabase
            .from('user_progress')
            .upsert({
              user_id: session.user.id,
              lesson_id: lessonId,
              status: 'completed',
              completed_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            }, {
              onConflict: 'user_id,lesson_id'
            });
          console.log('Progress saved successfully');
        } catch (error) {
          console.error('Error saving progress:', error);
        }
      }
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Navbar */}
      <header className="h-16 glass-card border-b border-white/10 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-4">
          <Link href={`/languages/${slug}`} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold font-display text-lg">{MOCK_LESSON.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-1.5 text-sm glass rounded-lg hover:bg-white/5 flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> 解説を見る
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Content */}
        <div className={`flex-1 overflow-y-auto p-8 border-r border-white/10 transition-all ${isSidebarOpen ? 'w-1/2' : 'hidden'}`}>
          <div className="prose prose-invert max-w-none">
            <div className="mb-8 p-4 glass rounded-xl border border-blue-500/20 bg-blue-500/5">
              <h3 className="flex items-center gap-2 text-blue-400 m-0 text-sm font-bold uppercase tracking-wider">
                <BookOpen className="w-4 h-4" /> Lesson Objective
              </h3>
              <p className="mt-2 text-gray-300">
                {MOCK_LESSON.practice_instruction}
              </p>
            </div>
            
            <div dangerouslySetInnerHTML={{ __html: formatMarkdown(MOCK_LESSON.description) }} />
          </div>
        </div>

        {/* Right: Editor */}
        <div className="flex-1 flex flex-col bg-[#1e1e1e]">
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage="javascript"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                fontSize: 16,
                minimap: { enabled: false },
                padding: { top: 20 },
                scrollBeyondLastLine: false,
              }}
            />
          </div>

          {/* Footer / Controls */}
          <div className="h-32 glass-card border-t border-white/10 p-6 flex items-center justify-between">
            <div>
              <AnimatePresence>
                {isCorrect === true && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-green-500 font-bold"
                  >
                    <CheckCircle className="w-6 h-6" /> 正解！進捗が保存されました。
                  </motion.div>
                )}
                {isCorrect === false && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-red-500 font-bold"
                  >
                    <RefreshCcw className="w-5 h-5" /> もう一度試してみましょう。
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="flex gap-4">
              {isCorrect === true ? (
                <button
                  onClick={() => router.push(`/languages/${slug}`)}
                  className="premium-button flex items-center gap-2"
                >
                  次のレッスンへ <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleCheck}
                  className="premium-button flex items-center gap-2"
                >
                  <Code className="w-5 h-5" /> コードを判定する
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple markdown formatter helper (simplified for this demo)
function formatMarkdown(text: string) {
  return text
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-10 mb-6">$1</h1>')
    .replace(/`(.*?)`/g, '<code class="bg-white/10 px-1.5 py-0.5 rounded text-blue-300">$1</code>')
    .replace(/```javascript([\s\S]*?)```/g, '<pre class="bg-black/50 p-4 rounded-lg my-4 border border-white/10"><code>$1</code></pre>')
    .split('\n').map(line => line.trim() === '' ? '<br/>' : `<p class="mb-4 text-gray-300">${line}</p>`).join('');
}
