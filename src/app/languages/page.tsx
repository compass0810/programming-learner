'use client';

import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Code2, Braces, Terminal, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const MOCK_LANGUAGES = [
  { id: 'js', name: 'JavaScript', slug: 'javascript', description: 'Web開発の王道言語。フロントエンドからバックエンドまで。', icon: <Code2 className="w-10 h-10 text-yellow-500" /> },
  { id: 'py', name: 'Python', slug: 'python', description: 'シンプルで強力。AI、データ分析、Web制作まで幅広く。', icon: <Terminal className="w-10 h-10 text-blue-500" /> },
  { id: 'ts', name: 'TypeScript', slug: 'typescript', description: 'JavaScriptに型安全を。大規模開発のデファクトスタンダード。', icon: <Braces className="w-10 h-10 text-blue-600" /> },
];

export default function LanguagesPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push('/');
      } else {
        setUser(session.user);
      }
    });
  }, [router]);

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <header className="mb-16">
        <h1 className="text-4xl font-bold font-display mb-4">学習する言語を選択</h1>
        <p className="text-gray-400">あなたのキャリアや興味に合わせて、最適な言語からスタートしましょう。</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_LANGUAGES.map((lang, index) => (
          <motion.div
            key={lang.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={`/languages/${lang.slug}`} className="block group">
              <div className="glass-card p-8 h-full flex flex-col">
                <div className="mb-6 p-4 glass w-fit rounded-2xl group-hover:scale-110 transition-transform">
                  {lang.icon}
                </div>
                <h2 className="text-2xl font-bold mb-4 font-display">{lang.name}</h2>
                <p className="text-gray-400 mb-8 flex-grow">{lang.description}</p>
                <div className="flex items-center gap-2 text-blue-400 font-semibold">
                  コースを見る <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
