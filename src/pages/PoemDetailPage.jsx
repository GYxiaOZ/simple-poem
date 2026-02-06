import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Volume2, VolumeX, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import poemsData from '../data/poems.json';
import { PinyinText, TTSPlayer, AnnotationPanel, PinyinToggle, SettingsPanel } from '../components';
import { useLocalStorage, usePoemProgress, useTTS } from '../hooks';

export function PoemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const poem = useMemo(() => 
    poemsData.poems.find((p) => p.id === id),
    [id]
  );

  const [settings, setSettings] = useLocalStorage('baby-poem-settings', {
    showPinyin: true,
  });
  
  const { favorites, toggleFavorite, isFavorite, recordRead } = usePoemProgress();
  const [selectedWord, setSelectedWord] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);

  // TTS Hook
  const { isPlaying, speakLines, stop } = useTTS({ defaultRate: 0.8 });

  // 获取当前阶段的诗歌列表和相邻诗歌
  const { prevPoem, nextPoem, currentIndex, totalCount } = useMemo(() => {
    if (!poem) return { prevPoem: null, nextPoem: null, currentIndex: 0, totalCount: 0 };
    
    const stagePoems = poemsData.poems.filter(p => p.stage === poem.stage);
    const currentIdx = stagePoems.findIndex(p => p.id === poem.id);
    
    return {
      prevPoem: currentIdx > 0 ? stagePoems[currentIdx - 1] : null,
      nextPoem: currentIdx < stagePoems.length - 1 ? stagePoems[currentIdx + 1] : null,
      currentIndex: currentIdx + 1,
      totalCount: stagePoems.length,
    };
  }, [poem]);

  // 记录阅读（只记录一次）
  useEffect(() => {
    if (poem && !hasRecorded) {
      recordRead(poem.id);
      setHasRecorded(true);
    }
  }, [poem, recordRead, hasRecorded]);

  // 切换诗歌时重置状态并回到顶部
  useEffect(() => {
    setHasRecorded(false);
    setSelectedWord(null);
    stop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, stop]);

  // 清理TTS
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  if (!poem) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-4">未找到该诗词</p>
          <button
            onClick={() => navigate('/list')}
            className="px-4 py-2 bg-accent text-white rounded-full"
          >
            返回列表
          </button>
        </div>
      </div>
    );
  }

  const handleWordClick = (word) => {
    if (poem.annotations[word]) {
      setSelectedWord({ word, annotation: poem.annotations[word] });
    }
  };

  const handlePlay = () => {
    if (isPlaying) {
      stop();
    } else {
      speakLines(poem.content);
    }
  };

  const togglePinyin = () => {
    setSettings({ ...settings, showPinyin: !settings.showPinyin });
  };

  const handlePrev = () => {
    if (prevPoem) {
      navigate(`/poem/${prevPoem.id}`);
    }
  };

  const handleNext = () => {
    if (nextPoem) {
      navigate(`/poem/${nextPoem.id}`);
    }
  };

  const poemText = poem.content.join('\n');

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-10 bg-bg-card/80 backdrop-blur-md border-b border-text-secondary/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/list')}
            className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-text-primary" />
          </button>

          <div className="flex items-center gap-2">
            {/* 设置按钮 */}
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
            >
              <Settings className="w-6 h-6 text-text-primary" />
            </button>

            {/* 拼音切换 */}
            <PinyinToggle 
              showPinyin={settings.showPinyin} 
              onToggle={togglePinyin} 
            />

            {/* 收藏按钮 */}
            <motion.button
              onClick={() => toggleFavorite(poem.id)}
              whileTap={{ scale: 0.85 }}
              className="p-2 hover:bg-text-secondary/10 rounded-full transition-colors"
            >
              <motion.div
                key={isFavorite(poem.id) ? 'liked' : 'unliked'}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <Heart
                  className={`w-6 h-6 ${
                    isFavorite(poem.id)
                      ? 'fill-accent text-accent'
                      : 'text-text-secondary'
                  }`}
                />
              </motion.div>
            </motion.button>

            {/* 播放按钮 */}
            <button
              onClick={handlePlay}
              className={`p-2 rounded-full transition-all duration-200 ${
                isPlaying
                  ? 'bg-accent text-[#1a1a1a] shadow-md'
                  : 'hover:bg-text-secondary/10 text-text-primary'
              }`}
            >
              {isPlaying ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            {poem.title}
          </h1>
          <p className="text-text-secondary">
            {poem.dynasty} · {poem.author}
          </p>
        </motion.div>

        {/* 诗词正文 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-bg-card rounded-3xl p-6 md:p-10 mb-6 shadow-sm"
        >
          <PinyinText
            content={poem.content}
            pinyin={poem.pinyin}
            showPinyin={settings.showPinyin}
            onWordClick={handleWordClick}
            annotations={poem.annotations}
          />
        </motion.div>

        {/* 译文 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="text-lg font-bold text-text-primary mb-3">译文</h2>
          <div className="bg-bg-card rounded-2xl p-5">
            <p className="text-text-primary leading-relaxed">{poem.translation}</p>
          </div>
        </motion.div>

        {/* 赏析 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-lg font-bold text-text-primary mb-3">赏析</h2>
          <div className="bg-bg-card rounded-2xl p-5">
            <p className="text-text-primary leading-relaxed">{poem.appreciation}</p>
          </div>
        </motion.div>

        {/* 注释提示 */}
        {Object.keys(poem.annotations).length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-sm text-text-secondary"
          >
            点击诗中的文字可以查看注释
          </motion.p>
        )}

        {/* 快速切换诗歌 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-text-secondary/10"
        >
          <button
            onClick={handlePrev}
            disabled={!prevPoem}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
              prevPoem
                ? 'bg-bg-card hover:bg-text-secondary/10 text-text-primary shadow-sm'
                : 'text-text-secondary/30 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <div className="text-left">
              <p className="text-xs text-text-secondary">上一首</p>
              {prevPoem && (
                <p className="text-sm font-medium truncate max-w-[120px]">{prevPoem.title}</p>
              )}
            </div>
          </button>

          <div className="text-center">
            <p className="text-xs text-text-secondary">{currentIndex} / {totalCount}</p>
          </div>

          <button
            onClick={handleNext}
            disabled={!nextPoem}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
              nextPoem
                ? 'bg-bg-card hover:bg-text-secondary/10 text-text-primary shadow-sm'
                : 'text-text-secondary/30 cursor-not-allowed'
            }`}
          >
            <div className="text-right">
              <p className="text-xs text-text-secondary">下一首</p>
              {nextPoem && (
                <p className="text-sm font-medium truncate max-w-[120px]">{nextPoem.title}</p>
              )}
            </div>
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </main>

      {/* 注释面板 */}
      <AnnotationPanel
        isOpen={!!selectedWord}
        word={selectedWord?.word}
        annotation={selectedWord?.annotation}
        onClose={() => setSelectedWord(null)}
      />

      {/* 设置面板 */}
      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
