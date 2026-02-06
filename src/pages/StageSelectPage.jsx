import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Baby, Flower2, GraduationCap, BookOpen } from 'lucide-react';
import { useLocalStorage } from '../hooks';

const stages = [
  {
    id: '0-2',
    age: '0-2岁',
    title: '韵律感知',
    description: '简单韵律，感受古诗之美',
    icon: Baby,
    color: 'bg-[#4CAF50]',
    poemCount: 15,
  },
  {
    id: '2-4',
    age: '2-4岁',
    title: '画面理解',
    description: '生动场景，理解诗意画面',
    icon: Flower2,
    color: 'bg-[#FF9800]',
    poemCount: 18,
  },
  {
    id: '4-6',
    age: '4-6岁',
    title: '理解赏析',
    description: '深入理解，培养文学素养',
    icon: GraduationCap,
    color: 'bg-[#2196F3]',
    poemCount: 17,
  },
];

export function StageSelectPage() {
  const navigate = useNavigate();
  const [settings, setSettings] = useLocalStorage('baby-poem-settings', {
    showPinyin: true,
    currentStage: '0-2',
    theme: 'system',
  });
  const [progress] = useLocalStorage('baby-poem-progress', {});

  // 获取上次学习的诗词
  const getLastLearnedPoem = () => {
    const entries = Object.entries(progress);
    if (entries.length === 0) return null;
    
    return entries.reduce((latest, [id, data]) => {
      return new Date(data.lastRead) > new Date(latest.lastRead) 
        ? { id, ...data } 
        : latest;
    }, { id: entries[0][0], ...entries[0][1] });
  };

  const lastLearned = getLastLearnedPoem();

  const handleStageSelect = (stageId) => {
    setSettings({ ...settings, currentStage: stageId });
    navigate('/list');
  };

  const handleContinue = () => {
    if (lastLearned) {
      navigate(`/poem/${lastLearned.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            古诗启蒙
          </h1>
          <p className="text-text-secondary">
            选择适合宝宝的年龄段，开始学习之旅
          </p>
        </motion.div>

        {/* 阶段卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleStageSelect(stage.id)}
                className="bg-bg-card rounded-3xl p-6 shadow-sm border border-text-secondary/10 
                         cursor-pointer hover:shadow-lg transition-all"
              >
                <div className={`${stage.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h2 className="text-2xl font-bold text-text-primary mb-1">
                  {stage.age}
                </h2>
                <h3 className="text-lg font-medium text-accent mb-2">
                  {stage.title}
                </h3>
                <p className="text-sm text-text-secondary mb-4">
                  {stage.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <BookOpen className="w-4 h-4" />
                  <span>{stage.poemCount} 首诗词</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 继续学习按钮 */}
        {lastLearned && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <button
              onClick={handleContinue}
              className="inline-flex items-center gap-2 px-6 py-3 bg-text-primary text-white 
                       rounded-full hover:bg-text-primary/90 transition-all active:scale-95"
            >
              <BookOpen className="w-5 h-5" />
              <span>继续学习</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
