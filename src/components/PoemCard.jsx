import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, BookOpen } from 'lucide-react';

/**
 * 诗词卡片组件
 * @param {Object} props
 * @param {Object} props.poem - 诗词数据
 * @param {boolean} props.isFavorite - 是否已收藏
 * @param {number} props.readCount - 阅读次数
 * @param {Function} props.onClick - 点击回调
 * @param {Function} props.onToggleFavorite - 切换收藏回调
 */
export function PoemCard({ poem, isFavorite, readCount, onClick, onToggleFavorite }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const preview = poem.content.slice(0, 2).join('，') + '...';

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    onToggleFavorite?.();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-bg-card rounded-2xl p-4 shadow-sm border border-text-secondary/10 
                 cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-text-primary">{poem.title}</h3>
        <motion.button
          onClick={handleFavoriteClick}
          whileTap={{ scale: 0.8 }}
          className="p-1.5 rounded-full hover:bg-accent/20 transition-colors"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isFavorite ? 'liked' : 'unliked'}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-accent text-accent' : 'text-text-secondary'
                }`}
              />
            </motion.div>
          </AnimatePresence>
        </motion.button>
      </div>
      
      <p className="text-sm text-text-secondary mb-2">
        {poem.dynasty} · {poem.author}
      </p>
      
      <p className="text-text-primary text-sm line-clamp-2 mb-3">{preview}</p>
      
      {readCount > 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-1 text-xs text-accent"
        >
          <BookOpen className="w-3 h-3" />
          <span>已读 {readCount} 次</span>
        </motion.div>
      )}
    </motion.div>
  );
}
