'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Book, Play, CheckCircle2, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const MOCK_CHAPTERS = [
  {
    id: 'c1',
    title: '基礎の基礎',
    lessons: [
      { id: 'l1', title: 'はじめの一歩 (Hello World)', completed: true },
      { id: 'l2', title: '変数とデータ型', completed: true },
      { id: 'l3', title: '演算子の使い方', completed: false },
    ]
  },
  {
    id: 'c2',
    title: '制御フロー',
    lessons: [
      { id: 'l4', title: '条件分岐 (if文)', completed: false },
      { id: 'l5', title: '繰り返し処理 (for文)', completed: false },
    ]
  }
];

export default function ChaptersPage() {
  const { slug } = useParams();
  const languageName = slug ? String(slug).charAt(0).toUpperCase() + String(slug).slice(1) : 'Language';

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <Link href="/languages" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 inline-block">
        <ArrowLeft className="w-4 h-4" /> 言語選択に戻る
      </Link>

      <div className="flex items-end justify-between mb-12">
        <div>
          <h1 className="text-5xl font-bold font-display mb-4">{languageName} 学習コース</h1>
          <p className="text-gray-400">各チャプターを順番に進めて、{languageName}の基礎をマスターしましょう。</p>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-sm text-gray-500 uppercase tracking-widest mb-1">進捗状況</div>
          <div className="text-3xl font-bold font-display text-blue-400">40%</div>
        </div>
      </div>

      <div className="space-y-12">
        {MOCK_CHAPTERS.map((chapter, cIndex) => (
          <motion.section
            key={chapter.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: cIndex * 0.1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                {cIndex + 1}
              </div>
              <h2 className="text-2xl font-bold font-display">{chapter.title}</h2>
            </div>

            <div className="grid gap-4">
              {chapter.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/languages/${slug}/lessons/${lesson.id}`}
                  className="group"
                >
                  <div className={`glass-card p-5 flex items-center justify-between border-l-4 ${lesson.completed ? 'border-l-green-500' : 'border-l-blue-500'}`}>
                    <div className="flex items-center gap-4">
                      {lesson.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : (
                        <Play className="w-6 h-6 text-blue-500 group-hover:scale-125 transition-transform" />
                      )}
                      <span className="font-medium text-lg group-hover:text-blue-400 transition-colors">
                        {lesson.title}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 italic">
                      {lesson.completed ? '習得済み' : '未完了'}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
