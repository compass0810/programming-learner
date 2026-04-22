'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { Code2, BookOpen, CheckCircle, ArrowRight, Github, LogIn } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase glass text-blue-400">
          Future of Learning
        </span>
        <h1 className="mb-8 text-6xl font-bold tracking-tight md:text-8xl font-display premium-gradient-text">
          Programming<br />Learner
        </h1>
        <p className="max-w-2xl mx-auto mb-12 text-lg text-gray-400 leading-relaxed">
          プログラミングの基礎から実践までを、一本道でしっかりサポート。
          目標に向かって一つずつステップを積み重ね、着実な成長を実感しましょう。
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          {user ? (
            <Link href="/languages" className="premium-button flex items-center gap-2">
              学習を開始する <ArrowRight className="w-5 h-5" />
            </Link>
          ) : (
            <button onClick={handleLogin} className="premium-button flex items-center gap-2">
              <LogIn className="w-5 h-5" /> Googleでログイン
            </button>
          )}
          <a href="#features" className="px-8 py-3 font-semibold transition-colors rounded-xl glass hover:bg-white/5">
            詳細を見る
          </a>
        </div>
      </motion.div>

      {/* Feature Section Preview */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 gap-6 mt-32 md:grid-cols-3 max-w-6xl mx-auto w-full"
        id="features"
      >
        <FeatureCard
          icon={<Code2 className="w-8 h-8 text-blue-500" />}
          title="実践的な演習"
          description="Monaco Editorを使用した本格的なコード入力環境で、学んだことをすぐに試せます。"
        />
        <FeatureCard
          icon={<BookOpen className="w-8 h-8 text-purple-500" />}
          title="体系的な学習"
          description="言語選択から基礎、応用まで、チャプター分けされた目次で迷わず進めます。"
        />
        <FeatureCard
          icon={<CheckCircle className="w-8 h-8 text-green-500" />}
          title="進捗を自動保存"
          description="Googleアカウントでログインすれば、いつどこで学習を止めても続きから再開できます。"
        />
      </motion.div>

      <footer className="mt-40 text-gray-500 text-sm">
        &copy; 2026 ProgrammingLearner. All rights reserved.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 text-left glass-card">
      <div className="mb-6">{icon}</div>
      <h3 className="mb-4 text-xl font-bold font-display">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}
