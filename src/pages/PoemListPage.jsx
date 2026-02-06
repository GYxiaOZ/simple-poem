import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Settings, Grid3X3, Heart, BookOpen } from 'lucide-react';
import poemsData from '../data/poems.json';
import { PoemCard, SettingsPanel } from '../components';
import { useLocalStorage, usePoemProgress } from '../hooks';

const filters = [
  { id: 'all', label: '全部' },
  { id: 'learned', label: '已学习' },
  { id: 'favorite', label: '收藏' },
];

const stageLabels = {
  '0-2': '0-2岁 · 韵律感知',
  '2-4': '2-4岁 · 画面理解',
  '4-6': '4-6岁 · 理解赏析',
};

export function PoemListPage() {
  const navigate = useNavigate();
  const [settings] = useLocalStorage('baby-poem-settings', {
    currentStage: '0-2',
  });
  const [activeFilter, setActiveFilter] = useState('all');
  const [showSettings, setShowSettings] = useState(false);
  const { favorites, toggleFavorite, isFavorite, getReadCount, isLearned } = usePoemProgress();

  // 根据当前阶段和筛选条件过滤诗词
  const filteredPoems = useMemo(() => {
    const stagePoems = poemsData.poems.filter(
      (poem) => poem.stage === settings.currentStage
    );

    switch (activeFilter) {
      case 'learned':
        return stagePoems.filter((poem) => isLearned(poem.id));
      case 'favorite':
        return stagePoems.filter((poem) => isFavorite(poem.id));
      default:
        return stagePoems;
    }
  }, [settings.currentStage, activeFilter, isLearned, isFavorite]);

  const handlePoemClick = (poemId) => {
    navigate(`/poem/${poemId}`);
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-10 bg-bg-card/80 backdrop-blur-md border-b border-text-secondary/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-text-primary" />
          </button>

          <div className="text-center">
            <h1 className="text-lg font-bold text-text-primary">
              {stageLabels[settings.currentStage]}
            </h1>
            <p className="text-xs text-text-secondary">
              共 {filteredPoems.length} 首
            </p>
          </div>

          <button 
            onClick={() => setShowSettings(true)}
            className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
          >
            <Settings className="w-6 h-6 text-text-primary" />
          </button>
        </div>

        {/* 筛选栏 */}
        <div className="max-w-4xl mx-auto px-4 pb-3">
          <div className="flex gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-accent text-white'
                    : 'bg-text-secondary/10 text-text-secondary hover:bg-text-secondary/20'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 诗词列表 */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {filteredPoems.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {filteredPoems.map((poem, index) => (
              <motion.div
                key={poem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PoemCard
                  poem={poem}
                  isFavorite={isFavorite(poem.id)}
                  readCount={getReadCount(poem.id)}
                  onClick={() => handlePoemClick(poem.id)}
                  onToggleFavorite={(e) => {
                    e?.stopPropagation?.();
                    toggleFavorite(poem.id);
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <Grid3X3 className="w-16 h-16 text-text-secondary/30 mx-auto mb-4" />
            <p className="text-text-secondary">
              {activeFilter === 'favorite'
                ? '还没有收藏任何诗词'
                : activeFilter === 'learned'
                ? '还没有学习记录'
                : '暂无诗词'}
            </p>
          </div>
        )}
      </main>

      {/* 设置面板 */}
      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
