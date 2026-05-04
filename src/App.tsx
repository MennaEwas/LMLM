/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BookHeart, Sparkles, Star, Download, Heart } from 'lucide-react';

const PDF_OPTIONS = [
  {
    id: 'gratitude',
    title: 'مفكرة الامتنان',
    description: 'سجلي الأشياء الجميلة التي تشعرين بالامتنان لها كل يوم.',
    color: 'bg-pink-100 text-pink-700',
    icon: Heart,
  },
  {
    id: 'dreams',
    title: 'أحلامي الوردية',
    description: 'مساحة خاصة لتسجيل طموحاتك وأحلامك للمستقبل.',
    color: 'bg-purple-100 text-purple-700',
    icon: Star,
  },
  {
    id: 'daily',
    title: 'يومياتي السعيدة',
    description: 'صفحات يومية لتدوين أفكارك ومشاعرك بكل حرية.',
    color: 'bg-rose-100 text-rose-700',
    icon: BookHeart,
  },
  {
    id: 'achievements',
    title: 'إنجازاتي الصغيرة',
    description: 'احتفلي بنجاحاتك وخطواتك الإيجابية نحو أهدافك.',
    color: 'bg-fuchsia-100 text-fuchsia-700',
    icon: Sparkles,
  },
];

export default function App() {
  const handleDownloadSimulation = (id: string) => {
    const pdfDetails = PDF_OPTIONS.find((p) => p.id === id);
    const content = `هذا ملف تجريبي لـ: ${pdfDetails?.title}\nشكراً لاستخدامك مذكرات لملم!`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pdfDetails?.id}-journal.txt`; // We generate .txt for the simulation
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-pink-50 font-sans text-slate-800">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/40 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-300/30 blur-3xl" />
      
      <main className="max-w-5xl mx-auto px-6 py-16 relative z-10">
        <header className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center justify-center p-3 bg-pink-100 text-pink-500 rounded-2xl mb-4">
              <Sparkles className="w-8 h-8" />
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-pink-600 mb-6 font-bold tracking-tight">
              لملم
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              مكانك السري والآمن لتدوين أفكارك، أحلامك، وكل ما يدور في خاطرك. 
              اختاري تصميمك المفضل وابدئي رحلتكِ!
            </p>
          </motion.div>
        </header>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {PDF_OPTIONS.map((pdf) => (
            <motion.button
              key={pdf.id}
              onClick={() => handleDownloadSimulation(pdf.id)}
              className="text-right group bg-white p-8 rounded-[2rem] border-2 border-pink-100 shadow-sm hover:shadow-xl hover:border-pink-300 transition-all duration-300 relative overflow-hidden flex flex-col"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex-grow">
                <div className={`w-14 h-14 rounded-2xl flex justify-center items-center mb-6 ${pdf.color} shadow-inner`}>
                  <pdf.icon strokeWidth={2.5} size={28} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-3 group-hover:text-pink-600 transition-colors">
                  {pdf.title}
                </h3>
                <p className="text-slate-500 mb-4">
                  {pdf.description}
                </p>
              </div>
              <div className="relative z-10 mt-auto pt-4 flex items-center text-pink-500 font-medium opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all">
                <Download className="w-5 h-5 ml-2" />
                تحميل التصميم
              </div>
            </motion.button>
          ))}
        </motion.div>
      </main>
    </div>
  );
}

